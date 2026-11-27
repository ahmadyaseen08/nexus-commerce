import { STORAGE_KEYS } from '../constants';
import * as storage from './storage';

export const customerService = {
  getAll: () => storage.get(STORAGE_KEYS.customers, []),
  getById: (id) => customerService.getAll().find((c) => c.id === id) ?? null,
  getByEmail: (email) =>
    customerService.getAll().find((c) => c.email.toLowerCase() === String(email).toLowerCase()) ?? null,

  /** Saves internal CRM notes. Returns true on success. */
  updateNotes(id, notes) {
    const customers = customerService.getAll();
    if (!customers.some((c) => c.id === id)) return false;
    return storage.set(
      STORAGE_KEYS.customers,
      customers.map((c) => (c.id === id ? { ...c, notes } : c))
    );
  },
};
