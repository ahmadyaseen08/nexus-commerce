import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import DataTable from '../../components/admin/DataTable';
import EmptyState from '../../components/ui/EmptyState';
import StatusBadge from '../../components/ui/StatusBadge';
import { useCrm } from '../../context/CrmContext';
import { useAdminActions } from '../../hooks/useAdminActions';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './AdminPages.css';

function CustomerProfile({ customer }) {
  const { orders, inquiries } = useCrm();
  const { saveCustomerNotes } = useAdminActions();
  const [notes, setNotes] = useState(customer.notes);
  const [saveState, setSaveState] = useState('idle'); // idle | saved | error

  const customerOrders = orders
    .filter((o) => o.customerId === customer.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const customerInquiries = inquiries.filter(
    (i) => i.customerId === customer.id || i.email.toLowerCase() === customer.email.toLowerCase()
  );
  const { street, city, country } = customer.address;

  const handleSave = () => setSaveState(saveCustomerNotes(customer.id, notes.trim()) ? 'saved' : 'error');

  const orderColumns = [
    { key: 'id', label: 'Order', render: (o) => <strong>{o.id}</strong> },
    { key: 'createdAt', label: 'Date', render: (o) => formatDate(o.createdAt) },
    { key: 'total', label: 'Total', align: 'right', render: (o) => formatCurrency(o.total) },
    { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
  ];

  return (
    <div className="admin-page">
      <Link to="/admin/customers" className="link">← All customers</Link>
      <div className="admin-header">
        <div>
          <h1>{customer.name}</h1>
          <p>Customer since {formatDate(customer.createdAt)}</p>
        </div>
        <StatusBadge status={customer.status} />
      </div>

      <div className="admin-columns admin-columns--even">
        <section className="card" aria-labelledby="contact-heading">
          <div className="card-title-row"><h2 id="contact-heading">Contact</h2></div>
          <dl className="def-list">
            <dt>Email</dt><dd>{customer.email}</dd>
            <dt>Phone</dt><dd>{customer.phone}</dd>
            <dt>Address</dt><dd>{street}, {city}, {country}</dd>
            <dt>Orders</dt><dd>{customer.totalOrders}</dd>
            <dt>Total spent</dt><dd>{formatCurrency(customer.totalSpent)}</dd>
          </dl>
        </section>

        <section className="card" aria-labelledby="notes-heading">
          <div className="card-title-row"><h2 id="notes-heading">Internal notes</h2></div>
          <div className="field">
            <label htmlFor="customer-notes" className="sr-only">Internal notes</label>
            <textarea
              id="customer-notes"
              rows={4}
              value={notes}
              placeholder="Add a note for your team"
              onChange={(e) => {
                setNotes(e.target.value);
                setSaveState('idle');
              }}
            />
          </div>
          <div className="admin-toolbar">
            <button type="button" className="btn btn-primary" onClick={handleSave}>Save notes</button>
            <span role="status" className={saveState === 'error' ? 'error-text' : 'text-muted'}>
              {saveState === 'saved' && 'Notes saved.'}
              {saveState === 'error' && 'Could not save notes. Try again.'}
            </span>
          </div>
        </section>
      </div>

      <section className="card card--flush" aria-labelledby="orders-heading">
        <div className="card-title-row"><h2 id="orders-heading">Orders</h2></div>
        <DataTable columns={orderColumns} rows={customerOrders} rowKey="id" emptyMessage="This customer has no orders yet." />
      </section>

      <section className="card" aria-labelledby="inquiries-heading">
        <div className="card-title-row"><h2 id="inquiries-heading">Inquiries</h2></div>
        {customerInquiries.length === 0 ? (
          <p className="text-muted">No inquiries from this customer.</p>
        ) : (
          <ul className="plain-list">
            {customerInquiries.map((i) => (
              <li key={i.id}>
                <span>{i.subject} <span className="text-muted">({formatDate(i.createdAt)})</span></span>
                <StatusBadge status={i.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function CustomerDetailPage() {
  const { id } = useParams();
  const { customers } = useCrm();
  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <div className="admin-page">
        <EmptyState title="Customer not found" message="This customer may have been removed or the link is wrong.">
          <Link to="/admin/customers" className="btn btn-primary">Back to customers</Link>
        </EmptyState>
      </div>
    );
  }
  // key resets the notes box when you move between customers
  return <CustomerProfile key={customer.id} customer={customer} />;
}
