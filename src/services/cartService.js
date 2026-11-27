import { STORAGE_KEYS } from '../constants';
import * as storage from './storage';

// Cart lines are { productId, quantity }. Prices are read from products at display time.
export const cartService = {
  get: () => storage.get(STORAGE_KEYS.cart, []),
  save: (cart) => storage.set(STORAGE_KEYS.cart, cart),
};
