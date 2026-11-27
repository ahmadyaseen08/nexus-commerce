import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AddToCartButton from '../../components/store/AddToCartButton';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import QuantityStepper from '../../components/ui/QuantityStepper';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatters';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { products } = useStore();
  const { items } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => setQuantity(1), [slug]);

  const product = products.find((p) => p.slug === slug && p.status === 'active');

  if (!product) {
    return (
      <div className="detail">
        <EmptyState title="Product not found" message="This product may have been removed.">
          <Link to="/shop" className="btn btn-primary">Back to shop</Link>
        </EmptyState>
      </div>
    );
  }

  const inCart = items.find((i) => i.product.id === product.id)?.quantity ?? 0;
  const outOfStock = product.stock <= 0;

  return (
    <div className="detail">
      <Link to="/shop" className="detail__back">← Back to shop</Link>
      <div className="detail__layout">
        <img className="detail__image" src={product.image} alt={product.name} />
        <div className="detail__info">
          <span className="detail__category">{product.category}</span>
          <h1>{product.name}</h1>
          <span className="detail__price">{formatCurrency(product.price)}</span>
          <div>
            {outOfStock ? (
              <Badge tone="danger">Out of stock</Badge>
            ) : (
              <Badge tone="success">In stock: {product.stock} available</Badge>
            )}
          </div>
          <p>{product.description}</p>
          <div className="detail__buy">
            {!outOfStock && (
              <QuantityStepper value={quantity} max={product.stock} onChange={setQuantity} />
            )}
            <AddToCartButton product={product} quantity={quantity} />
          </div>
          {inCart > 0 && <p className="detail__note">You have {inCart} in your cart. <Link to="/cart">View cart</Link></p>}
        </div>
      </div>
    </div>
  );
}
