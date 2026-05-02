import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './Checkout.css';

const STATES = ['Andhra Pradesh','Assam','Bihar','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand','West Bengal'];

export default function Checkout() {
  const { items, subtotal, discount, couponCode, shippingCharge, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [address, setAddress] = useState({
    fullName: user?.address?.fullName || user?.name || '',
    phone: user?.address?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    pincode: user?.address?.pincode || '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) { toast.error('Your cart is empty'); return; }
    setPlacing(true);
    try {
      const res = await api.post('/orders', { shippingAddress: address, couponCode });
      setOrderId(res.data.order._id);
      setOrdered(true);
      toast.success('Order placed successfully! 🎉');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (ordered) {
    return (
      <main style={{ paddingTop: '80px', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '480px', margin: '0 auto' }}>
          <div className="success-icon">🎉</div>
          <h1 style={{ marginBottom: '16px' }}>Order <span className="gradient-text">Confirmed!</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
            Your order has been placed successfully.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '32px' }}>
            Order ID: <code style={{ color: 'var(--gold)' }}>{orderId}</code>
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/orders')}>View My Orders</button>
            <button className="btn btn-outline" onClick={() => navigate('/products')}>Continue Shopping</button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Checkout</h1>
        </div>

        <div className="checkout-grid">
          {/* Address Form */}
          <div>
            <h2 className="checkout-section-title">Delivery Address</h2>
            <form id="checkout-form" onSubmit={handleSubmit} className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" required value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} placeholder="Recipient's full name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input className="form-input" required value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} placeholder="10-digit mobile" pattern="[0-9]{10}" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input className="form-input" required value={address.street} onChange={e => setAddress({...address, street: e.target.value})} placeholder="House no., Street, Area, Landmark" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input className="form-input" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} placeholder="City" />
                </div>
                <div className="form-group">
                  <label className="form-label">Pincode</label>
                  <input className="form-input" required value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} placeholder="6-digit pincode" pattern="[0-9]{6}" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">State</label>
                <select className="form-input" required value={address.state} onChange={e => setAddress({...address, state: e.target.value})}>
                  <option value="">Select state</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="payment-method">
                <h3>Payment Method</h3>
                <div className="cod-box">
                  <span>💵</span>
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>Pay when your order arrives at your door</p>
                  </div>
                  <span className="badge badge-green">Selected</span>
                </div>
              </div>

              <button id="place-order-btn" type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={placing || items.length === 0}>
                {placing ? 'Placing Order...' : `Place Order · ₹${total}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="order-sidebar">
            <h2 className="checkout-section-title">Order Summary</h2>
            <div className="order-items">
              {items.map(item => (
                <div key={item.product?._id || item._id} className="checkout-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p className="checkout-item-name">{item.name}</p>
                    <p className="checkout-item-qty">Qty: {item.quantity}</p>
                  </div>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="checkout-totals">
              <div className="total-row-sm"><span>Subtotal</span><span>₹{subtotal}</span></div>
              {discount > 0 && <div className="total-row-sm" style={{ color: 'var(--success)' }}><span>Discount ({couponCode})</span><span>−₹{discount}</span></div>}
              <div className="total-row-sm"><span>Shipping</span><span>{shippingCharge === 0 ? '🎉 Free' : `₹${shippingCharge}`}</span></div>
              <div className="divider" style={{ margin: '12px 0' }} />
              <div className="total-row-sm grand"><span>Total</span><span>₹{total}</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
