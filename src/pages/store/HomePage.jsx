import { Link } from 'react-router-dom';
import ProductCard from '../../components/store/ProductCard';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, FREE_SHIPPING_THRESHOLD } from '../../constants';
import { formatCurrency } from '../../utils/formatters';
import './HomePage.css';

export default function HomePage() {
  const { products } = useStore();
  const active = products.filter((p) => p.status === 'active');
  const featured = active.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <h1>Desk gear that gets out of your way</h1>
          <p>
            Headphones, keyboards, monitors and lighting for focused work.
            Free shipping on orders over {formatCurrency(FREE_SHIPPING_THRESHOLD)}.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn-primary">Shop all products</Link>
            <Link to="/contact" className="btn btn-outline">Ask a question</Link>
          </div>
        </div>
        <img
          className="hero__image"
          src="/images/hero.svg"
          width="800"
          height="600"
          alt="A desk setup with a monitor, keyboard, mouse, lamp and headphones"
        />
      </section>

      {featured.length > 0 && (
        <section className="home-section" aria-labelledby="featured-heading">
          <div className="home-section__head">
            <h2 id="featured-heading">Featured products</h2>
            <Link to="/shop">View all</Link>
          </div>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="home-section" aria-labelledby="categories-heading">
        <h2 id="categories-heading">Shop by category</h2>
        <div className="category-list">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="card category-link">
              <strong>{c}</strong>
              <span>{active.filter((p) => p.category === c).length} products</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
