import { Link } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <div className="page-header">
      <EmptyState title="Page not found" message="The page you're looking for doesn't exist or has moved.">
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">Go to home</Link>
          <Link to="/shop" className="btn btn-outline">Browse products</Link>
        </div>
      </EmptyState>
    </div>
  );
}
