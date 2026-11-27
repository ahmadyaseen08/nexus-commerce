import { Link } from 'react-router-dom';
import QuantityStepper from '../ui/QuantityStepper';
import { formatCurrency } from '../../utils/formatters';
import './CartItem.css';

export default function CartItem({ item, onQuantityChange, onRemove }) {
  const { product, quantity, lineTotal } = item;
  return (
    <li className="cart-item">
      <img className="cart-item__image" src={product.image} alt="" />
      <div className="cart-item__info">
        <Link to={`/product/${product.slug}`} className="cart-item__name">{product.name}</Link>
        <span className="cart-item__price">{formatCurrency(product.price)} each</span>
        <div className="cart-item__actions">
          <QuantityStepper
            value={quantity}
            max={product.stock}
            label={`Quantity for ${product.name}`}
            onChange={(q) => onQuantityChange(product.id, q)}
          />
          <button type="button" className="cart-item__remove" onClick={() => onRemove(product.id)}>
            Remove
          </button>
          <span className="cart-item__total">{formatCurrency(lineTotal)}</span>
        </div>
      </div>
    </li>
  );
}
