import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import AddToCartButton from './AddToCartButton';
import { formatCurrency } from '../../utils/formatters';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { slug, name, image, category, price, stock } = product;
  return (
    <article className="product-card">
      <Link to={`/product/${slug}`} className="product-card__link">
        <img className="product-card__image" src={image} alt={name} loading="lazy" />
        <div className="product-card__body">
          <span className="product-card__category">{category}</span>
          <h3 className="product-card__name">{name}</h3>
          <div className="product-card__meta">
            <span className="product-card__price">{formatCurrency(price)}</span>
            {stock === 0 && <Badge tone="danger">Out of stock</Badge>}
            {stock > 0 && stock <= 5 && <Badge tone="warning">Only {stock} left</Badge>}
          </div>
        </div>
      </Link>
      <div className="product-card__footer">
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
