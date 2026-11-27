// Bump DATA_VERSION to re-seed demo data on next load.
export const DATA_VERSION = 3;

export const STORAGE_KEYS = {
  products: 'nexus_products',
  customers: 'nexus_customers',
  orders: 'nexus_orders',
  inquiries: 'nexus_inquiries',
  cart: 'nexus_cart',
  auth: 'nexus_auth',
  version: 'nexus_version',
};

export const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
export const INQUIRY_STATUSES = ['new', 'in-progress', 'resolved'];
export const CUSTOMER_STATUSES = ['new', 'active', 'vip'];
export const PRODUCT_STATUSES = ['active', 'draft'];
export const CATEGORIES = ['Audio', 'Accessories', 'Displays', 'Home Office'];

export const FREE_SHIPPING_THRESHOLD = 100;
export const FLAT_SHIPPING = 7.99;

// DEMO ONLY: not real security. Anyone can read this in the browser.
export const ADMIN_CREDENTIALS = { username: 'admin', password: 'nexus123' };

// A customer becomes "vip" once their total spend reaches this amount.
export const VIP_SPEND_THRESHOLD = 500;
