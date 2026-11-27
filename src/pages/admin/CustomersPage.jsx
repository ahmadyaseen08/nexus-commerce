import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../components/admin/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { useCrm } from '../../context/CrmContext';
import { CUSTOMER_STATUSES } from '../../constants';
import { formatCurrency, formatDate, formatStatus } from '../../utils/formatters';
import './AdminPages.css';

export default function CustomersPage() {
  const { customers } = useCrm();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return customers
      .filter((c) => statusFilter === 'all' || c.status === statusFilter)
      .filter((c) => !term || c.name.toLowerCase().includes(term) || c.email.toLowerCase().includes(term))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [customers, search, statusFilter]);

  const columns = [
    { key: 'name', label: 'Name', render: (c) => <Link to={`/admin/customers/${c.id}`} className="link">{c.name}</Link> },
    { key: 'email', label: 'Email' },
    { key: 'city', label: 'City', render: (c) => c.address.city },
    { key: 'totalOrders', label: 'Orders', align: 'right' },
    { key: 'totalSpent', label: 'Total spent', align: 'right', render: (c) => formatCurrency(c.totalSpent) },
    { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
    { key: 'createdAt', label: 'Joined', render: (c) => formatDate(c.createdAt) },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Customers</h1>
          <p>{rows.length} of {customers.length} customers</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <input type="search" placeholder="Search by name or email" aria-label="Search customers" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {CUSTOMER_STATUSES.map((s) => (
            <option key={s} value={s}>{formatStatus(s)}</option>
          ))}
        </select>
      </div>

      <div className="card card--flush">
        <DataTable columns={columns} rows={rows} rowKey="id" emptyMessage="No customers match your filters." />
      </div>
    </div>
  );
}
