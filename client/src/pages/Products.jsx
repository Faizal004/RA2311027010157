import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

const CATEGORIES = ['all', 'classic', 'spicy', 'sweet', 'herby', 'premium'];
const SORTS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low', value: 'price_asc' },
  { label: 'Price: High', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (sort) params.set('sort', sort);
    if (search) params.set('search', search);

    api.get(`/products?${params.toString()}`)
      .then(res => setProducts(res.data.products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category, sort, search]);

  const updateParam = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    setSearchParams(p);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParam('search', searchInput);
  };

  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Shop All <span className="gradient-text">Flavours</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            {products.length} product{products.length !== 1 ? 's' : ''} {category !== 'all' ? `in "${category}"` : 'available'}
          </p>
        </div>

        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            {/* Search */}
            <div className="filter-section">
              <h4 className="filter-title">Search</h4>
              <form onSubmit={handleSearch}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    id="search-input"
                    type="text"
                    className="form-input"
                    placeholder="Search flavours..."
                    value={searchInput}
                    onChange={e => setSearchInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">Go</button>
                </div>
              </form>
            </div>

            {/* Category */}
            <div className="filter-section">
              <h4 className="filter-title">Category</h4>
              <div className="filter-options">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    id={`cat-${cat}`}
                    className={`filter-chip ${category === cat ? 'active' : ''}`}
                    onClick={() => updateParam('category', cat === 'all' ? '' : cat)}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="filter-section">
              <h4 className="filter-title">Sort By</h4>
              <div className="filter-options">
                {SORTS.map(s => (
                  <button
                    key={s.value}
                    className={`filter-chip ${sort === s.value ? 'active' : ''}`}
                    onClick={() => updateParam('sort', s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Coupon hint */}
            <div className="coupon-hint">
              <span className="badge badge-gold">🎟️ AROVAA10</span>
              <p>10% off on orders above ₹299</p>
            </div>
          </aside>

          {/* Grid */}
          <div className="products-main">
            {loading ? (
              <div className="loading-screen"><div className="spinner" /></div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>No products found</h3>
                <p>Try a different category or search term</p>
              </div>
            ) : (
              <div className="products-grid">
                {products.map(p => <ProductCard key={p._id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
