import { Link, useSearchParams } from 'react-router-dom';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import { useCrm } from '../../context/CrmContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './OrderSuccessPage.css';

export default function OrderSuccessPage() {
  const [params] = useSearchParams();
  const { orders, customers } = useCrm();
  const order = orders.find((o) => o.id === params.get('order'));

  if (!order) {
    return (
      <div className="success">
        <EmptyState title="Order not found" message="We couldn't find that order.">
          <Link to="/shop" className="btn btn-primary">Back to shop</Link>
        </EmptyState>
      </div>
    );
  }

  const customer = customers.find((c) => c.id === order.customerId);
  const { street, city, country } = order.shippingAddress;

  return (
    <div className="success">
      <div className="success__header">
        <h1>Thank you{customer ? `, ${customer.name.split(' ')[0]}` : ''}. Your order is placed.</h1>
        <p className="text-muted">
          Order {order.id} on {formatDate(order.createdAt)}. <Badge tone="warning">Pending</Badge>
        </p>
      </div>

      <section className="card" aria-label="Items ordered">
        <ul className="success__lines">
          {order.items.map((item) => (
            <li key={item.productId}>
              <span>{item.name} × {item.quantity}</span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="success__row"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
        <div className="success__row">
          <span>Shipping</span>
          <span>{order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}</span>
        </div>
        <div className="success__row success__row--total"><span>Total</span><span>{formatCurrency(order.total)}</span></div>
      </section>

      <section className="card" aria-label="Shipping address">
        <h2>Shipping to</h2>
        <address className="success__address">
          {customer && <span>{customer.name}</span>}
          <span>{street}</span>
          <span>{city}, {country}</span>
        </address>
      </section>

      <div className="success__actions">
        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
        <Link to="/" className="btn btn-outline">Back to home</Link>
      </div>
    </div>
  );
}
