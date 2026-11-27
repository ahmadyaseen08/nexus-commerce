import { STORAGE_KEYS, DATA_VERSION } from '../constants';
import { seedProducts, seedCustomers, seedOrders, seedInquiries } from './seedData';

function hasStorage() {
  try {
    return typeof window !== 'undefined' && !!window.localStorage;
  } catch {
    return false;
  }
}

export function get(key, fallback = null) {
  if (!hasStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (err) {
    console.warn(`[storage] Could not read "${key}"`, err);
    return fallback;
  }
}

export function set(key, value) {
  if (!hasStorage()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`[storage] Could not write "${key}"`, err);
    return false;
  }
}

export function remove(key) {
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(key);
  } catch (err) {
    console.warn(`[storage] Could not remove "${key}"`, err);
  }
}

/**
 * Cross-tab sync. The browser fires "storage" only in OTHER tabs, never in the
 * tab that made the change, so same-tab updates must go through React state.
 * handler receives the changed key (null when localStorage.clear() was called).
 */
export function subscribe(handler) {
  if (!hasStorage()) return () => {};
  const listener = (event) => {
    if (event.storageArea !== window.localStorage) return;
    handler(event.key);
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}

function writeSeedData() {
  set(STORAGE_KEYS.products, seedProducts);
  set(STORAGE_KEYS.customers, seedCustomers);
  set(STORAGE_KEYS.orders, seedOrders);
  set(STORAGE_KEYS.inquiries, seedInquiries);
  set(STORAGE_KEYS.version, DATA_VERSION);
}

/** Seeds demo data on first load (or when DATA_VERSION changes). */
export function initializeData() {
  if (get(STORAGE_KEYS.version) !== DATA_VERSION) writeSeedData();
}

/** Restores demo data. Does not touch cart or auth. */
export function resetDemoData() {
  writeSeedData();
}

/** True if the browser lets us save data (false in some private modes or when blocked). */
export function isAvailable() {
  if (!hasStorage()) return false;
  try {
    const probe = '__nexus_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}
