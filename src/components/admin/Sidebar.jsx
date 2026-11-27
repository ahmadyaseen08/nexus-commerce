import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCrm } from '../../context/CrmContext';
import './Sidebar.css';

const links = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/customers', label: 'Customers' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/inquiries', label: 'Inquiries' },
];

export default function Sidebar({ open }) {
  const { logout } = useAuth();
  const { inquiries } = useCrm();
  const newInquiries = inquiries.filter((i) => i.status === 'new').length;
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <aside className={`sidebar${open ? ' sidebar--open' : ''}`} aria-label="Admin navigation">
      <div className="sidebar__brand">
        NEXUS<span> CRM</span>
      </div>
      <nav className="sidebar__nav">
        {links.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className="sidebar__link">
            {label}
            {to === '/admin/inquiries' && newInquiries > 0 && (
              <span className="sidebar__badge" aria-label={`${newInquiries} new`}>{newInquiries}</span>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <Link to="/">View storefront</Link>
        <button type="button" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}
