import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© 2026 NEXUS-COMMERCE. Demo store with fictional products.</span>
        <Link to="/admin">Staff login</Link>
      </div>
    </footer>
  );
}
