import { STORAGE_KEYS } from '../constants';
import * as storage from './storage';

export const productService = {
  getAll: () => storage.get(STORAGE_KEYS.products, []),
  getById: (id) => productService.getAll().find((p) => p.id === id) ?? null,
  getBySlug: (slug) => productService.getAll().find((p) => p.slug === slug) ?? null,
};
