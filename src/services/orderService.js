import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD, ORDER_STATUSES, STORAGE_KEYS, VIP_SPEND_THRESHOLD } from '../constants';
import { nextSequentialId } from '../utils/id';
import * as storage from './storage';
import { productService } from './productService';
import { customerService } from './customerService';
import { cartService } from './cartService';

const round2 = (n) => Math.round(n * 100) / 100;
const fail = (errors) => ({ ok: false, errors });

// Saves [key, previousValue, nextValue] entries in order. If one save fails,
// the earlier ones are put back so data is never left half-written.
function commit(writes) {
  const done = [];
  for (const [key, previous, next] of writes) {
    if (!storage.set(key, next)) {
      done.forEach(([k, prev]) => storage.set(k, prev));
      return false;
    }
    done.push([key, previous]);
  }
  return true;
}

export const orderService = {
  getAll: () => storage.get(STORAGE_KEYS.orders, []),
  getById: (id) => orderService.getAll().find((o) => o.id === id) ?? null,
  getByCustomerId: (customerId) => orderService.getAll().filter((o) => o.customerId === customerId),

  /**
   * Turns the current cart into an order. In one step it:
   * checks stock, creates or updates the customer (matched by email),
   * saves the order, reduces product stock and empties the cart.
   * Returns { ok: true, order, customer } or { ok: false, errors: [...] }.
   */
  placeOrder(info) {
    const cart = cartService.get();
    if (cart.length === 0) return fail(['Your cart is empty.']);

    // 1. Validate stock and snapshot the items.
    const products = productService.getAll();
    const problems = [];
    const items = [];
    for (const line of cart) {
      const product = products.find((p) => p.id === line.productId && p.status === 'active');
      if (!product) {
        problems.push('An item in your cart is no longer available.');
      } else if (product.stock < line.quantity) {
        problems.push(product.stock === 0 ? `${product.name} is out of stock.` : `${product.name}: only ${product.stock} left.`);
      } else {
        items.push({ productId: product.id, name: product.name, price: product.price, quantity: line.quantity });
      }
    }
    if (problems.length > 0) return fail(problems);

    // 2. Totals (same shipping rule as the cart page).
    const subtotal = round2(items.reduce((sum, i) => sum + i.price * i.quantity, 0));
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
    const total = round2(subtotal + shipping);

    // 3. Customer: update if the email is known, otherwise create.
    const now = new Date().toISOString();
    const customers = customerService.getAll();
    const email = info.email.trim().toLowerCase();
    const address = { street: info.street.trim(), city: info.city.trim(), country: info.country.trim() };
    const existing = customers.find((c) => c.email.toLowerCase() === email);
    const totalSpent = round2((existing?.totalSpent ?? 0) + total);
    const customer = {
      ...(existing ?? {
        id: nextSequentialId('cust', customers.map((c) => c.id), { start: 1, pad: 3 }),
        notes: '',
        createdAt: now,
      }),
      name: info.name.trim(),
      email,
      phone: info.phone.trim(),
      address,
      totalOrders: (existing?.totalOrders ?? 0) + 1,
      totalSpent,
      status: totalSpent >= VIP_SPEND_THRESHOLD || existing?.status === 'vip' ? 'vip' : existing ? 'active' : 'new',
    };

    // 4. Order, stock and customer list.
    const orders = orderService.getAll();
    const order = {
      id: nextSequentialId('ord', orders.map((o) => o.id), { start: 1001 }),
      customerId: customer.id,
      items,
      subtotal,
      shipping,
      total,
      status: 'pending',
      shippingAddress: address,
      createdAt: now,
      updatedAt: now,
    };
    const nextProducts = products.map((p) => {
      const item = items.find((i) => i.productId === p.id);
      return item ? { ...p, stock: p.stock - item.quantity, updatedAt: now } : p;
    });
    const nextCustomers = existing
      ? customers.map((c) => (c.id === customer.id ? customer : c))
      : [...customers, customer];

    // 5. Save everything. If any write fails, put the earlier ones back.
    const writes = [
      [STORAGE_KEYS.products, products, nextProducts],
      [STORAGE_KEYS.customers, customers, nextCustomers],
      [STORAGE_KEYS.orders, orders, [...orders, order]],
      [STORAGE_KEYS.cart, cart, []],
    ];
    if (!commit(writes)) return fail(['Could not save your order. Please try again.']);
    return { ok: true, order, customer };
  },

  /**
   * Changes an order's status (admin). Cancelling puts the stock back and removes the
   * order from the customer's totals; reopening a cancelled order does the reverse.
   * Returns { ok: true, order } or { ok: false, errors: [...] }.
   */
  updateStatus(orderId, status) {
    if (!ORDER_STATUSES.includes(status)) return fail(['Unknown order status.']);
    const orders = orderService.getAll();
    const order = orders.find((o) => o.id === orderId);
    if (!order) return fail(['Order not found.']);
    if (order.status === status) return { ok: true, order };

    const products = productService.getAll();
    const customers = customerService.getAll();
    let nextProducts = products;
    let nextCustomers = customers;
    const now = new Date().toISOString();

    const cancelling = status === 'cancelled';
    const reopening = order.status === 'cancelled';
    if (cancelling || reopening) {
      const sign = cancelling ? 1 : -1; // +1 gives stock back, -1 takes it again
      if (reopening) {
        const short = order.items.find((item) => {
          const product = products.find((p) => p.id === item.productId);
          return !product || product.stock < item.quantity;
        });
        if (short) return fail([`Can't reopen this order: not enough stock for ${short.name}.`]);
      }
      nextProducts = products.map((p) => {
        const item = order.items.find((i) => i.productId === p.id);
        return item ? { ...p, stock: p.stock + sign * item.quantity, updatedAt: now } : p;
      });
      nextCustomers = customers.map((c) =>
        c.id === order.customerId
          ? {
              ...c,
              totalOrders: Math.max(0, c.totalOrders - sign),
              totalSpent: round2(Math.max(0, c.totalSpent - sign * order.total)),
            }
          : c
      );
    }

    const updated = { ...order, status, updatedAt: now };
    const writes = [
      [STORAGE_KEYS.orders, orders, orders.map((o) => (o.id === orderId ? updated : o))],
      [STORAGE_KEYS.products, products, nextProducts],
      [STORAGE_KEYS.customers, customers, nextCustomers],
    ];
    if (!commit(writes)) return fail(['Could not update the order. Please try again.']);
    return { ok: true, order: updated };
  },
};
