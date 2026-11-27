// Fictional demo data. Totals are derived so the numbers always agree.
import { FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING } from '../constants';

// Each product has its own image in public/images/products/<slug>.svg
const productImage = (name) => `/images/products/${slugify(name)}.svg`;
const round2 = (n) => Math.round(n * 100) / 100;
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// ---------- products ----------
const makeProduct = (n, name, description, price, category, stock, featured = false) => ({
  id: `prod_${String(n).padStart(3, '0')}`,
  name,
  slug: slugify(name),
  description,
  price,
  category,
  image: productImage(name),
  stock,
  status: 'active',
  featured,
  createdAt: '2026-09-01T09:00:00.000Z',
  updatedAt: '2026-09-01T09:00:00.000Z',
});

export const seedProducts = [
  makeProduct(1, 'Pulse Wireless Headphones', 'Over-ear Bluetooth headphones with active noise cancelling and 30-hour battery life.', 89.99, 'Audio', 42, true),
  makeProduct(2, 'Orbit Mechanical Keyboard', 'Compact 75% layout with hot-swappable switches and a solid aluminium frame.', 74.5, 'Accessories', 30),
  makeProduct(3, 'Vertex 27-inch 4K Monitor', 'IPS panel, 60 Hz, USB-C input with 65 W power delivery.', 329, 'Displays', 12, true),
  makeProduct(4, 'Lumen Smart Desk Lamp', 'Adjustable colour temperature, touch dimming and a built-in USB charging port.', 39.99, 'Home Office', 60),
  makeProduct(5, 'Flux USB-C Hub 7-in-1', 'HDMI, two USB-A ports, SD and microSD readers, Ethernet and USB-C pass-through.', 34.99, 'Accessories', 85),
  makeProduct(6, 'Aero Ergonomic Mouse', 'Vertical wireless mouse with adjustable DPI and a quiet-click design.', 49, 'Accessories', 54),
  makeProduct(7, 'Echo Mini Bluetooth Speaker', 'Pocket-sized speaker with 12-hour playback and an IPX7 water-resistant body.', 59.99, 'Audio', 38, true),
  makeProduct(8, 'Zenith Laptop Stand', 'Foldable aluminium stand with six height settings. Out of stock for testing.', 29.99, 'Home Office', 0),
];

// ---------- customers (totals filled in below) ----------
const baseCustomers = [
  { id: 'cust_001', name: 'Amara Khan', email: 'amara.khan@example.com', phone: '+1 555 0101', address: { street: '12 Willow Lane', city: 'Austin', country: 'USA' }, status: 'active', notes: 'Prefers email contact.', createdAt: '2026-09-15T10:00:00.000Z' },
  { id: 'cust_002', name: 'Daniel Brooks', email: 'daniel.brooks@example.com', phone: '+1 555 0102', address: { street: '88 Harbor Street', city: 'Seattle', country: 'USA' }, status: 'vip', notes: 'Interested in bulk office orders.', createdAt: '2026-09-20T12:30:00.000Z' },
  { id: 'cust_003', name: 'Sofia Alvarez', email: 'sofia.alvarez@example.com', phone: '+1 555 0103', address: { street: '5 Maple Court', city: 'Denver', country: 'USA' }, status: 'active', notes: '', createdAt: '2026-10-02T08:15:00.000Z' },
  { id: 'cust_004', name: 'Hamza Malik', email: 'hamza.malik@example.com', phone: '+44 20 5550 0104', address: { street: '31 Kings Road', city: 'London', country: 'UK' }, status: 'new', notes: '', createdAt: '2026-11-20T16:45:00.000Z' },
  { id: 'cust_005', name: 'Emily Carter', email: 'emily.carter@example.com', phone: '+1 555 0105', address: { street: '240 Pine Avenue', city: 'Portland', country: 'USA' }, status: 'new', notes: 'Cancelled first order, follow up.', createdAt: '2026-10-27T11:00:00.000Z' },
];

// ---------- orders ----------
const productById = Object.fromEntries(seedProducts.map((p) => [p.id, p]));
const customerById = Object.fromEntries(baseCustomers.map((c) => [c.id, c]));

const makeOrder = (n, customerId, lines, status, createdAt) => {
  const items = lines.map(([productId, quantity]) => {
    const p = productById[productId];
    return { productId, name: p.name, price: p.price, quantity };
  });
  const subtotal = round2(items.reduce((sum, i) => sum + i.price * i.quantity, 0));
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  return {
    id: `ord_${n}`,
    customerId,
    items,
    subtotal,
    shipping,
    total: round2(subtotal + shipping),
    status,
    shippingAddress: customerById[customerId].address,
    createdAt,
    updatedAt: createdAt,
  };
};

export const seedOrders = [
  makeOrder(1001, 'cust_001', [['prod_001', 1], ['prod_005', 1]], 'delivered', '2026-10-05T14:20:00.000Z'),
  makeOrder(1002, 'cust_002', [['prod_003', 1]], 'shipped', '2026-11-10T09:05:00.000Z'),
  makeOrder(1003, 'cust_003', [['prod_004', 2], ['prod_006', 1]], 'processing', '2026-11-18T17:40:00.000Z'),
  makeOrder(1004, 'cust_004', [['prod_007', 1]], 'pending', '2026-11-22T13:10:00.000Z'),
  makeOrder(1005, 'cust_001', [['prod_002', 1]], 'delivered', '2026-11-02T10:30:00.000Z'),
  makeOrder(1006, 'cust_005', [['prod_005', 2]], 'cancelled', '2026-10-28T15:00:00.000Z'),
];

// Cancelled orders do not count toward customer totals.
export const seedCustomers = baseCustomers.map((c) => {
  const mine = seedOrders.filter((o) => o.customerId === c.id && o.status !== 'cancelled');
  return {
    ...c,
    totalOrders: mine.length,
    totalSpent: round2(mine.reduce((sum, o) => sum + o.total, 0)),
  };
});

// ---------- inquiries ----------
export const seedInquiries = [
  { id: 'inq_001', customerId: 'cust_003', name: 'Sofia Alvarez', email: 'sofia.alvarez@example.com', subject: 'Delivery time for order #1003', message: 'Hi, could you tell me when my order is expected to arrive?', status: 'new', replyNotes: '', createdAt: '2026-11-21T09:00:00.000Z' },
  { id: 'inq_002', customerId: null, name: 'Imran Raza', email: 'imran.raza@example.com', subject: 'Bulk discount for 20 keyboards', message: 'We are setting up a small office. Do you offer discounts on 20 or more units?', status: 'in-progress', replyNotes: 'Asked the supplier for a quote.', createdAt: '2026-11-19T14:30:00.000Z' },
  { id: 'inq_003', customerId: 'cust_001', name: 'Amara Khan', email: 'amara.khan@example.com', subject: 'Warranty on Pulse headphones', message: 'How long is the warranty and how do I claim it?', status: 'resolved', replyNotes: 'Sent the 12-month warranty details by email.', createdAt: '2026-10-12T11:15:00.000Z' },
  { id: 'inq_004', customerId: null, name: 'Laura Singh', email: 'laura.singh@example.com', subject: 'When will the Zenith Laptop Stand be back?', message: 'I would like to order one as soon as it is available again.', status: 'new', replyNotes: '', createdAt: '2026-11-23T18:05:00.000Z' },
];
