import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import './Navbar.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          NEXUS<span>-COMMERCE</span>
        </Link>
        <nav className="navbar__links" aria-label="Main">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className="navbar__link">
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/cart" className="navbar__link navbar__cart" aria-label={`Cart, ${itemCount} items`}>
          Cart
          {itemCount > 0 && <span className="navbar__badge">{itemCount}</span>}
        </NavLink>
      </div>
    </header>
  );
}
