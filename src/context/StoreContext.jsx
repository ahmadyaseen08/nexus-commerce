import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants';
import * as storage from '../services/storage';
import { productService } from '../services/productService';
import { cartService } from '../services/cartService';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => productService.getAll());
  const [cart, setCart] = useState(() => cartService.get());

  // Cross-tab updates: the "storage" event (fires in OTHER tabs only).
  useEffect(
    () =>
      storage.subscribe((key) => {
        if (key === null || key === STORAGE_KEYS.products) setProducts(productService.getAll());
        if (key === null || key === STORAGE_KEYS.cart) setCart(cartService.get());
      }),
    []
  );

  // Same-tab updates: write through the service, then update React state.
  const saveCart = useCallback((next) => {
    cartService.save(next);
    setCart(next);
  }, []);

  /** Returns how many units were actually added (0 if out of stock or already at max). */
  const addToCart = useCallback(
    (productId, quantity = 1) => {
      const product = products.find((p) => p.id === productId && p.status === 'active');
      if (!product || product.stock <= 0) return 0;
      const current = cart.find((l) => l.productId === productId)?.quantity ?? 0;
      const next = Math.min(current + quantity, product.stock);
      if (next <= current) return 0;
      saveCart(
        current === 0
          ? [...cart, { productId, quantity: next }]
          : cart.map((l) => (l.productId === productId ? { ...l, quantity: next } : l))
      );
      return next - current;
    },
    [products, cart, saveCart]
  );

  const removeFromCart = useCallback(
    (productId) => saveCart(cart.filter((l) => l.productId !== productId)),
    [cart, saveCart]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      const product = products.find((p) => p.id === productId);
      const capped = product ? Math.min(quantity, product.stock) : quantity;
      if (capped <= 0) return removeFromCart(productId);
      saveCart(cart.map((l) => (l.productId === productId ? { ...l, quantity: capped } : l)));
    },
    [products, cart, saveCart, removeFromCart]
  );

  const clearCart = useCallback(() => saveCart([]), [saveCart]);

  // Re-read products and cart after a service wrote to storage (e.g. checkout).
  const refresh = useCallback(() => {
    setProducts(productService.getAll());
    setCart(cartService.get());
  }, []);

  const value = useMemo(
    () => ({ products, cart, addToCart, removeFromCart, updateQuantity, clearCart, refresh }),
    [products, cart, addToCart, removeFromCart, updateQuantity, clearCart, refresh]
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
