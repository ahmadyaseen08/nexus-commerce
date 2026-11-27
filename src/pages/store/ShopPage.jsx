import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterBar from '../../components/store/FilterBar';
import ProductCard from '../../components/store/ProductCard';
import EmptyState from '../../components/ui/EmptyState';
import { useStore } from '../../context/StoreContext';
import { useDebounce } from '../../hooks/useDebounce';
import { CATEGORIES } from '../../constants';
import './ShopPage.css';

const SORTERS = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'name-asc': (a, b) => a.name.localeCompare(b.name),
};

export default function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const debouncedSearch = useDebounce(search, 250);

  // Category lives in the URL so links from the home page work.
  const param = searchParams.get('category');
  const category = CATEGORIES.includes(param) ? param : 'All';
  const setCategory = (c) => setSearchParams(c === 'All' ? {} : { category: c });

  const visible = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        p.status === 'active' &&
        (category === 'All' || p.category === category) &&
        (!term || p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term))
    );
    return list.sort(SORTERS[sort]);
  }, [products, category, debouncedSearch, sort]);

  const clearFilters = () => {
    setSearch('');
    setSearchParams({});
  };

  return (
    <div className="shop">
      <div className="page-header">
        <h1>Shop</h1>
      </div>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        categories={CATEGORIES}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
      />
      <p className="shop__count" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'product' : 'products'}
      </p>
      {visible.length === 0 ? (
        <EmptyState title="No products found" message="Try a different search term or category.">
          <button type="button" className="btn btn-outline" onClick={clearFilters}>Clear filters</button>
        </EmptyState>
      ) : (
        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
