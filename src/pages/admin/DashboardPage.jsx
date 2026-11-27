import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../components/admin/DataTable';
import StatCard from '../../components/admin/StatCard';
import Badge from '../../components/ui/Badge';
import StatusBadge from '../../components/ui/StatusBadge';
import { useStore } from '../../context/StoreContext';
import { useCrm } from '../../context/CrmContext';
import { useAdminActions } from '../../hooks/useAdminActions';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './AdminPages.css';

const LOW_STOCK_LIMIT = 5;

export default function DashboardPage() {
  const { products } = useStore();
  const { customers, orders, inquiries } = useCrm();
  const { resetDemoData } = useAdminActions();

  const stats = useMemo(
    () => ({
      revenue: orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0),
      pending: orders.filter((o) => o.status === 'pending').length,
      vip: customers.filter((c) => c.status === 'vip').length,
      newInquiries: inquiries.filter((i) => i.status === 'new').length,
      lowStock: products.filter((p) => p.status === 'active' && p.stock <= LOW_STOCK_LIMIT),
      recent: [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5),
    }),
    [products, customers, orders, inquiries]
  );

  const customerName = (id) => customers.find((c) => c.id === id)?.name ?? 'Unknown customer';

  const handleReset = () => {
    if (window.confirm('Reset all demo data? Orders, customers, products and stock go back to the starting data.')) {
      resetDemoData();
    }
  };

  const columns = [
    { key: 'id', label: 'Order', render: (o) => <strong>{o.id}</strong> },
    { key: 'customer', label: 'Customer', render: (o) => customerName(o.customerId) },
    { key: 'createdAt', label: 'Date', render: (o) => formatDate(o.createdAt) },
    { key: 'total', label: 'Total', align: 'right', render: (o) => formatCurrency(o.total) },
    { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Dashboard</h1>
        <button type="button" className="btn btn-outline" onClick={handleReset}>Reset demo data</button>
      </div>

      <div className="stat-grid">
        <StatCard label="Revenue" value={formatCurrency(stats.revenue)} note="Excludes cancelled orders" />
        <StatCard label="Orders" value={orders.length} note={`${stats.pending} pending`} />
        <StatCard label="Customers" value={customers.length} note={`${stats.vip} VIP`} />
        <StatCard label="Low stock" value={stats.lowStock.length} note={`${LOW_STOCK_LIMIT} units or fewer`} />
        <StatCard label="New inquiries" value={stats.newInquiries} note={`${inquiries.length} in total`} />
      </div>

      <div className="admin-columns admin-columns--wide">
        <section className="card card--flush" aria-labelledby="recent-heading">
          <div className="card-title-row">
            <h2 id="recent-heading">Recent orders</h2>
            <Link to="/admin/orders" className="link">View all</Link>
          </div>
          <DataTable columns={columns} rows={stats.recent} rowKey="id" emptyMessage="No orders yet." />
        </section>

        <section className="card" aria-labelledby="low-stock-heading">
          <div className="card-title-row">
            <h2 id="low-stock-heading">Low stock</h2>
            <Link to="/admin/products" className="link">View products</Link>
          </div>
          {stats.lowStock.length === 0 ? (
            <p className="text-muted">All products are well stocked.</p>
          ) : (
            <ul className="plain-list">
              {stats.lowStock.map((p) => (
                <li key={p.id}>
                  <span>{p.name}</span>
                  <Badge tone={p.stock === 0 ? 'danger' : 'warning'}>{p.stock === 0 ? 'Out of stock' : `${p.stock} left`}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
