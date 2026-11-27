import SearchBar from './SearchBar';
import './FilterBar.css';

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export default function FilterBar({ search, onSearchChange, categories, category, onCategoryChange, sort, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__row">
        <SearchBar value={search} onChange={onSearchChange} />
        <label className="filter-bar__sort">
          Sort by
          <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="filter-bar__chips" role="group" aria-label="Filter by category">
        {['All', ...categories].map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={c === category} onClick={() => onCategoryChange(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
