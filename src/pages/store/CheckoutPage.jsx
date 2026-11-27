import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';
import FormField from '../../components/ui/FormField';
import { useCart } from '../../hooks/useCart';
import { useCheckout } from '../../hooks/useCheckout';
import { validateCheckoutForm } from '../../utils/validators';
import { formatCurrency } from '../../utils/formatters';
import './CheckoutPage.css';

const INITIAL = { name: '', email: '', phone: '', street: '', city: '', country: '' };

export default function CheckoutPage() {
  const { items, subtotal, shipping, total } = useCart();
  const { placeOrder } = useCheckout();
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [orderErrors, setOrderErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="checkout">
        <div className="page-header"><h1>Checkout</h1></div>
        <EmptyState title="Your cart is empty" message="Add a product before checking out.">
          <Link to="/shop" className="btn btn-primary">Browse products</Link>
        </EmptyState>
      </div>
    );
  }

  const bind = (field, autoComplete, extra = {}) => ({
    id: field,
    value: values[field],
    error: errors[field],
    autoComplete,
    onChange: (e) => setValues((prev) => ({ ...prev, [field]: e.target.value })),
    ...extra,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateCheckoutForm(values);
    setErrors(found);
    setOrderErrors([]);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setSubmitting(true);
    const result = placeOrder(values);
    if (!result.ok) {
      setOrderErrors(result.errors);
      setSubmitting(false);
      return;
    }
    navigate(`/order-success?order=${result.order.id}`, { replace: true });
  };

  return (
    <div className="checkout">
      <div className="page-header"><h1>Checkout</h1></div>
      <div className="checkout__layout">
        <form id="checkout-form" className="card checkout__form" onSubmit={handleSubmit} noValidate>
          {orderErrors.length > 0 && (
            <div className="checkout__alert" role="alert">
              <strong>We couldn't place your order.</strong>
              <ul>{orderErrors.map((message) => <li key={message}>{message}</li>)}</ul>
              <Link to="/cart">Update your cart</Link>
            </div>
          )}
          <fieldset className="checkout__section">
            <legend>Contact</legend>
            <FormField label="Full name" {...bind('name', 'name')} />
            <div className="checkout__grid checkout__grid--two">
              <FormField label="Email" type="email" {...bind('email', 'email')} />
              <FormField label="Phone" type="tel" {...bind('phone', 'tel')} />
            </div>
          </fieldset>
          <fieldset className="checkout__section">
            <legend>Shipping address</legend>
            <FormField label="Street address" {...bind('street', 'street-address')} />
            <div className="checkout__grid checkout__grid--two">
              <FormField label="City" {...bind('city', 'address-level2')} />
              <FormField label="Country" {...bind('country', 'country-name')} />
            </div>
          </fieldset>
        </form>

        <aside className="card checkout__summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <ul className="checkout__lines">
            {items.map(({ product, quantity, lineTotal }) => (
              <li key={product.id}>
                <span>{product.name} × {quantity}</span>
                <span>{formatCurrency(lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="checkout__row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="checkout__row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
          </div>
          <div className="checkout__row checkout__row--total"><span>Total</span><span>{formatCurrency(total)}</span></div>
          <button type="submit" form="checkout-form" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
          <p className="checkout__note">This is a demo store. No payment is taken.</p>
        </aside>
      </div>
    </div>
  );
}
