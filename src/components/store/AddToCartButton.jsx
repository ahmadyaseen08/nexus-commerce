import { useEffect, useState } from 'react';
import { useCart } from '../../hooks/useCart';

export default function AddToCartButton({ product, quantity = 1, className = '' }) {
  const { addToCart } = useCart();
  const [status, setStatus] = useState('idle'); // idle | added | max

  useEffect(() => {
    if (status === 'idle') return undefined;
    const timer = setTimeout(() => setStatus('idle'), 1600);
    return () => clearTimeout(timer);
  }, [status]);

  if (product.stock <= 0) {
    return <button type="button" className={`btn btn-outline ${className}`} disabled>Out of stock</button>;
  }

  const handleClick = () => setStatus(addToCart(product.id, quantity) > 0 ? 'added' : 'max');
  const label = status === 'added' ? 'Added to cart' : status === 'max' ? 'Max in cart' : 'Add to cart';

  return (
    <button type="button" className={`btn btn-primary ${className}`} onClick={handleClick} aria-live="polite">
      {label}
    </button>
  );
}
