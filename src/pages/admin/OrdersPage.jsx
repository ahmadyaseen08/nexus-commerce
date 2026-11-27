import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../components/admin/DataTable';
import OrderStatusSelect from '../../components/admin/OrderStatusSelect';
import StatusBadge from '../../components/ui/StatusBadge';
import { useCrm } from '../../context/CrmContext';
import { useAdminActions } from '../../hooks/useAdminActions';
import { ORDER_STATUSES } from '../../constants';
import { formatCurrency, formatDate, formatStatus } from '../../utils/formatters';
import './AdminPages.css';

export default function OrdersPage() {
  const { orders, customers } = useCrm();
  const { updateOrderStatus } = useAdminActions();
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [error, setError] = useState('');

  const customerById = useMemo(() => Object.fromEntries(customers.map((c) => [c.id, c])), [customers]);

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orders
      .filter((o) => statusFilter === 'all' || o.status === statusFilter)
      .filter(
        (o) =>
          !term ||
          o.id.toLowerCase().includes(term) ||
          (customerById[o.customerId]?.name ?? '').toLowerCase().includes(term)
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [orders, customerById, statusFilter, search]);

  const handleStatusChange = (orderId, next) => {
    const result = updateOrderStatus(orderId, next);
    setError(result.ok ? '' : result.errors.join(' '));
  };

  const columns = [
    { key: 'id', label: 'Order', render: (o) => <strong>{o.id}</strong> },
    { key: 'createdAt', label: 'Date', render: (o) => formatDate(o.createdAt) },
    { key: 'customer', label: 'Customer', render: (o) => customerById[o.customerId]?.name ?? 'Unknown customer' },
    { key: 'items', label: 'Items', align: 'right', render: (o) => o.items.reduce((sum, i) => sum + i.quantity, 0) },
    { key: 'total', label: 'Total', align: 'right', render: (o) => formatCurrency(o.total) },
    { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
    {
      key: 'change',
      label: 'Change status',
      render: (o) => (
        <OrderStatusSelect value={o.status} label={`Status for order ${o.id}`} onChange={(next) => handleStatusChange(o.id, next)} />
      ),
    },
    {
      key: 'details',
      label: 'Details',
      render: (o) => (
        <button type="button" className="link-button" aria-expanded={expandedId === o.id} onClick={() => setExpandedId(expandedId === o.id ? null : o.id)}>
          {expandedId === o.id ? 'Hide' : 'View'}
        </button>
      ),
    },
  ];

  const renderDetails = (o) => {
    const customer = customerById[o.customerId];
    const { street, city, country } = o.shippingAddress;
    return (
      <div className="admin-columns admin-columns--even">
        <ul className="plain-list" aria-label={`Items in order ${o.id}`}>
          {o.items.map((item) => (
            <li key={item.productId}>
              <span>{item.name} × {item.quantity}</span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="def-list">
          <dt>Subtotal</dt><dd>{formatCurrency(o.subtotal)}</dd>
          <dt>Shipping</dt><dd>{o.shipping === 0 ? 'Free' : formatCurrency(o.shipping)}</dd>
          <dt>Total</dt><dd>{formatCurrency(o.total)}</dd>
          <dt>Ship to</dt><dd>{street}, {city}, {country}</dd>
          <dt>Customer</dt>
          <dd>{customer ? <Link to={`/admin/customers/${customer.id}`} className="link">{customer.name}</Link> : 'Unknown customer'}</dd>
        </dl>
      </div>
    );
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Orders</h1>
          <p>{rows.length} of {orders.length} orders</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <input type="search" placeholder="Search by order ID or customer" aria-label="Search orders" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>{formatStatus(s)}</option>
          ))}
        </select>
      </div>

      {error && <p className="alert-error" role="alert">{error}</p>}

      <div className="card card--flush">
        <DataTable
          columns={columns}
          rows={rows}
          rowKey="id"
          emptyMessage="No orders match your filters."
          expandedKey={expandedId}
          renderExpanded={renderDetails}
        />
      </div>
    </div>
  );
}
