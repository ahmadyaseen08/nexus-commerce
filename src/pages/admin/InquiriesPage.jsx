import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../components/admin/DataTable';
import StatusSelect from '../../components/admin/StatusSelect';
import StatusBadge from '../../components/ui/StatusBadge';
import { useCrm } from '../../context/CrmContext';
import { useAdminActions } from '../../hooks/useAdminActions';
import { INQUIRY_STATUSES } from '../../constants';
import { formatDate, formatStatus } from '../../utils/formatters';
import './AdminPages.css';

function InquiryDetails({ inquiry, customer, onSaveNotes }) {
  const [notes, setNotes] = useState(inquiry.replyNotes);
  const [saveState, setSaveState] = useState('idle'); // idle | saved | error

  const handleSave = () => setSaveState(onSaveNotes(inquiry.id, notes.trim()) ? 'saved' : 'error');

  return (
    <div className="admin-columns admin-columns--even inquiry-details">
      <div>
        <h3>Message</h3>
        <p className="inquiry-message">{inquiry.message}</p>
        <dl className="def-list">
          <dt>From</dt><dd>{inquiry.name} ({inquiry.email})</dd>
          <dt>Customer</dt>
          <dd>
            {customer ? <Link to={`/admin/customers/${customer.id}`} className="link">{customer.name}</Link> : 'Not a customer yet'}
          </dd>
        </dl>
      </div>
      <div>
        <div className="field">
          <label htmlFor={`notes-${inquiry.id}`}><h3>Reply notes (internal)</h3></label>
          <textarea
            id={`notes-${inquiry.id}`}
            rows={4}
            value={notes}
            placeholder="Record what you replied or what to do next"
            onChange={(e) => {
              setNotes(e.target.value);
              setSaveState('idle');
            }}
          />
        </div>
        <div className="admin-toolbar" style={{ marginTop: 'var(--space-3)' }}>
          <button type="button" className="btn btn-primary" onClick={handleSave}>Save notes</button>
          <span role="status" className={saveState === 'error' ? 'error-text' : 'text-muted'}>
            {saveState === 'saved' && 'Notes saved.'}
            {saveState === 'error' && 'Could not save notes. Try again.'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function InquiriesPage() {
  const { inquiries, customers } = useCrm();
  const { updateInquiry } = useAdminActions();
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [error, setError] = useState('');

  const findCustomer = (i) =>
    customers.find((c) => c.id === i.customerId) ??
    customers.find((c) => c.email.toLowerCase() === i.email.toLowerCase());

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return inquiries
      .filter((i) => statusFilter === 'all' || i.status === statusFilter)
      .filter(
        (i) =>
          !term ||
          i.name.toLowerCase().includes(term) ||
          i.email.toLowerCase().includes(term) ||
          i.subject.toLowerCase().includes(term)
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [inquiries, statusFilter, search]);

  const newCount = inquiries.filter((i) => i.status === 'new').length;

  const handleStatusChange = (id, status) => {
    const result = updateInquiry(id, { status });
    setError(result.ok ? '' : result.errors.join(' '));
  };

  const columns = [
    { key: 'createdAt', label: 'Received', render: (i) => formatDate(i.createdAt) },
    {
      key: 'from',
      label: 'From',
      render: (i) => (
        <span>
          <strong>{i.name}</strong>
          <br />
          <span className="text-muted">{i.email}</span>
        </span>
      ),
    },
    { key: 'subject', label: 'Subject' },
    { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> },
    {
      key: 'change',
      label: 'Change status',
      render: (i) => (
        <StatusSelect
          options={INQUIRY_STATUSES}
          value={i.status}
          label={`Status for inquiry ${i.id}`}
          onChange={(next) => handleStatusChange(i.id, next)}
        />
      ),
    },
    {
      key: 'details',
      label: 'Details',
      render: (i) => (
        <button type="button" className="link-button" aria-expanded={expandedId === i.id} onClick={() => setExpandedId(expandedId === i.id ? null : i.id)}>
          {expandedId === i.id ? 'Hide' : 'View'}
        </button>
      ),
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Inquiries</h1>
          <p>{rows.length} of {inquiries.length} inquiries, {newCount} new</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <input type="search" placeholder="Search by name, email or subject" aria-label="Search inquiries" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {INQUIRY_STATUSES.map((s) => (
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
          emptyMessage="No inquiries match your filters."
          expandedKey={expandedId}
          renderExpanded={(i) => (
            <InquiryDetails key={i.id} inquiry={i} customer={findCustomer(i)} onSaveNotes={(id, notes) => updateInquiry(id, { replyNotes: notes }).ok} />
          )}
        />
      </div>
    </div>
  );
}
