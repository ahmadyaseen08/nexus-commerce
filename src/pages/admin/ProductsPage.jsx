import { useMemo } from 'react';
import DataTable from '../../components/admin/DataTable';
import Badge from '../../components/ui/Badge';
import StatusBadge from '../../components/ui/StatusBadge';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';
import './AdminPages.css';

export default function ProductsPage() {
  const { products } = useStore();
  const rows = useMemo(() => [...products].sort((a, b) => a.name.localeCompare(b.name)), [products]);

  const columns = [
    {
      key: 'name',
      label: 'Product',
      render: (p) => (
        <span className="cell-with-thumb">
          <img className="thumb" src={p.image} alt="" />
          <strong>{p.name}</strong>
        </span>
      ),
    },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price', align: 'right', render: (p) => formatCurrency(p.price) },
    {
      key: 'stock',
      label: 'Stock',
      align: 'right',
      render: (p) =>
        p.stock === 0 ? <Badge tone="danger">Out of stock</Badge> : p.stock <= 5 ? <Badge tone="warning">{p.stock} left</Badge> : p.stock,
    },
    { key: 'status', label: 'Status', render: (p) => <StatusBadge status={p.status} /> },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Products</h1>
          <p>Read-only view. Stock updates automatically when orders are placed or cancelled.</p>
        </div>
      </div>
      <div className="card card--flush">
        <DataTable columns={columns} rows={rows} rowKey="id" emptyMessage="No products." />
      </div>
    </div>
  );
}
