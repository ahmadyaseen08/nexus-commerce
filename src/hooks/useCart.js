import { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD } from '../constants';

const round2 = (n) => Math.round(n * 100) / 100;

// Joins cart lines with live product data and computes totals.
export function useCart() {
  const { products, cart, addToCart, removeFromCart, updateQuantity, clearCart } = useStore();

  const summary = useMemo(() => {
    const items = cart
      .map((line) => {
        const product = products.find((p) => p.id === line.productId);
        return product
          ? { product, quantity: line.quantity, lineTotal: round2(product.price * line.quantity) }
          : null;
      })
      .filter(Boolean);
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = round2(items.reduce((sum, i) => sum + i.lineTotal, 0));
    const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
    return { items, itemCount, subtotal, shipping, total: round2(subtotal + shipping) };
  }, [products, cart]);

  return { ...summary, addToCart, removeFromCart, updateQuantity, clearCart };
}
