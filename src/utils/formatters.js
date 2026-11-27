const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatCurrency = (amount) => currency.format(Number(amount) || 0);

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';

export const formatStatus = (status) => {
  const text = String(status ?? '').replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};
