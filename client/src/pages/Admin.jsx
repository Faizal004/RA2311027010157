import { useEffect, useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

const ORDER_STATUSES = ['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function Admin() {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tab === 'orders') {
      api.get('/orders').then(res => setOrders(res.data.orders)).finally(() => setLoading(false));
    } else {
      api.get('/products').then(res => setProducts(res.data.products)).finally(() => setLoading(false));
    }
    setLoading(true);
  }, [tab]);

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o));
      toast.success(`Order status updated to "${status}"`);
    } catch { toast.error('Failed to update status'); }
  };

  const toggleStock = async (product) => {
    try {
      await api.put(`/products/${product._id}`, { inStock: !product.inStock });
      setProducts(prev => prev.map(p => p._id === product._id ? { ...p, inStock: !p.inStock } : p));
      toast.success(`${product.name} is now ${!product.inStock ? 'in stock' : 'out of stock'}`);
    } catch { toast.error('Failed to update product'); }
  };

  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const deliveredCount = orders.filter(o => o.status === 'delivered').length;

  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Admin <span className="gradient-text">Dashboard</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Manage orders, products, and inventory</p>
        </div>

        {/* Stats */}
        <div className="admin-stats">
          <div className="stat-card card">
            <span className="stat-icon">📦</span>
            <div>
              <span className="stat-num">{orders.length}</span>
              <span className="stat-lbl">Total Orders</span>
            </div>
          </div>
          <div className="stat-card card">
            <span className="stat-icon">✅</span>
            <div>
              <span className="stat-num">{deliveredCount}</span>
              <span className="stat-lbl">Delivered</span>
            </div>
          </div>
          <div className="stat-card card">
            <span className="stat-icon">💰</span>
            <div>
              <span className="stat-num">₹{totalRevenue.toLocaleString()}</span>
              <span className="stat-lbl">Total Revenue</span>
            </div>
          </div>
          <div className="stat-card card">
            <span className="stat-icon">🛍️</span>
            <div>
              <span className="stat-num">{products.length}</span>
              <span className="stat-lbl">Products</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          <button id="tab-orders" className={`tab-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>📦 Orders</button>
          <button id="tab-products" className={`tab-btn ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>🛍️ Products</button>
        </div>

        {loading ? (
          <div className="loading-screen"><div className="spinner" /></div>
        ) : tab === 'orders' ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td><code className="order-code">#{order._id.slice(-8).toUpperCase()}</code></td>
                    <td>
                      <p>{order.user?.name || 'N/A'}</p>
                      <small>{order.user?.email}</small>
                    </td>
                    <td>{order.items.length} item(s)</td>
                    <td className="gold-text">₹{order.total}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      <select
                        className="status-select"
                        value={order.status}
                        onChange={e => updateStatus(order._id, e.target.value)}
                      >
                        {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={p.image} alt={p.name} style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--border)' }} />
                        <span>{p.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-gold">{p.category}</span></td>
                    <td className="gold-text">₹{p.price}</td>
                    <td>⭐ {p.rating}</td>
                    <td>
                      <span className={`badge ${p.inStock ? 'badge-green' : 'badge-red'}`}>
                        {p.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-outline btn-sm" onClick={() => toggleStock(p)}>
                        {p.inStock ? 'Mark Out' : 'Mark In'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
