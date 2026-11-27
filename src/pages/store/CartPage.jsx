import { Link } from 'react-router-dom';
import CartItem from '../../components/store/CartItem';
import EmptyState from '../../components/ui/EmptyState';
import { useCart } from '../../hooks/useCart';
import { FREE_SHIPPING_THRESHOLD } from '../../constants';
import { formatCurrency } from '../../utils/formatters';
import './CartPage.css';

export default function CartPage() {
  const { items, itemCount, subtotal, shipping, total, updateQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart">
        <div className="page-header"><h1>Your cart</h1></div>
        <EmptyState title="Your cart is empty" message="Add a product to see it here.">
          <Link to="/shop" className="btn btn-primary">Browse products</Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="page-header">
        <h1>Your cart</h1>
        <p className="text-muted">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
      </div>
      <div className="cart__layout">
        <div className="card">
          <ul className="cart__list">
            {items.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </ul>
        </div>
        <aside className="card cart__summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <div className="cart__row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="cart__row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
          </div>
          {shipping > 0 && (
            <p className="cart__hint">
              Add {formatCurrency(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
            </p>
          )}
          <div className="cart__row cart__row--total"><span>Total</span><span>{formatCurrency(total)}</span></div>
          <Link to="/checkout" className="btn btn-primary">Proceed to checkout</Link>
          <button type="button" className="cart__clear" onClick={clearCart}>Clear cart</button>
        </aside>
      </div>
    </div>
  );
}
