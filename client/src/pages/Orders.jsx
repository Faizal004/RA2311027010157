import { useEffect, useState } from 'react';
import api from '../utils/api';
import './Orders.css';

const STATUS_STEPS = ['placed', 'confirmed', 'processing', 'shipped', 'delivered'];

function StatusTimeline({ status }) {
  const idx = STATUS_STEPS.indexOf(status);
  return (
    <div className="timeline">
      {STATUS_STEPS.map((step, i) => (
        <div key={step} className={`timeline-step ${i <= idx ? 'done' : ''} ${i === idx ? 'current' : ''}`}>
          <div className="step-dot" />
          <span className="step-label">{step.charAt(0).toUpperCase() + step.slice(1)}</span>
          {i < STATUS_STEPS.length - 1 && <div className="step-line" />}
        </div>
      ))}
    </div>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    api.get('/orders/my')
      .then(res => setOrders(res.data.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen" style={{ paddingTop: '120px' }}><div className="spinner" /></div>;

  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="container">
        <div className="page-header">
          <h1>My <span className="gradient-text">Orders</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Track and manage your orders</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No orders yet</h3>
            <p>You haven't placed any orders. Start snacking!</p>
            <a href="/products" className="btn btn-primary">Shop Now</a>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card card">
                <div className="order-card-header" onClick={() => setExpanded(expanded === order._id ? null : order._id)}>
                  <div className="order-header-left">
                    <span className="order-id">#{order._id.slice(-8).toUpperCase()}</span>
                    <span className={`order-status status-${order.status}`}>{order.status}</span>
                    {order.status === 'cancelled' && <span className="badge badge-red">Cancelled</span>}
                  </div>
                  <div className="order-header-right">
                    <span className="order-total">₹{order.total}</span>
                    <span className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <span className="expand-btn">{expanded === order._id ? '▲' : '▼'}</span>
                  </div>
                </div>

                {expanded === order._id && (
                  <div className="order-details">
                    {/* Status Timeline */}
                    {order.status !== 'cancelled' && <StatusTimeline status={order.status} />}

                    {/* Items */}
                    <div className="order-items-grid">
                      {order.items.map((item, i) => (
                        <div key={i} className="order-item-row">
                          <img src={item.image} alt={item.name} />
                          <div>
                            <p className="order-item-name">{item.name}</p>
                            <p className="order-item-info">Qty: {item.quantity} × ₹{item.price}</p>
                          </div>
                          <span>₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Summary */}
                    <div className="order-summary-box">
                      <div className="summary-line"><span>Subtotal</span><span>₹{order.subtotal}</span></div>
                      {order.discount > 0 && <div className="summary-line" style={{ color: 'var(--success)' }}><span>Discount ({order.couponCode})</span><span>−₹{order.discount}</span></div>}
                      <div className="summary-line"><span>Shipping</span><span>{order.shippingCharge === 0 ? 'Free' : `₹${order.shippingCharge}`}</span></div>
                      <div className="summary-line grand"><span>Total</span><span>₹{order.total}</span></div>
                    </div>

                    {/* Address */}
                    <div className="order-address">
                      <h4>Delivery Address</h4>
                      <p>{order.shippingAddress.fullName} · {order.shippingAddress.phone}</p>
                      <p>{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
