import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose }) {
  const { items, subtotal, discount, shippingCharge, total, couponCode, updateQty, removeItem, applyCoupon } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const result = await applyCoupon(couponInput.trim());
      toast.success(`🎟️ "${result.code}" applied! You save ₹${result.discountAmount}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Invalid coupon');
    } finally {
      setCouponLoading(false);
    }
  };

  const handleCheckout = () => {
    if (!user) { toast.error('Please login to checkout'); navigate('/login'); onClose(); return; }
    onClose();
    navigate('/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div id="cart-drawer" className="cart-drawer">
        {/* Header */}
        <div className="drawer-header">
          <h3>Your Cart {items.length > 0 && <span className="cart-count">({items.length})</span>}</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {/* Items */}
        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some premium makhana to get started!</p>
              <button className="btn btn-primary" onClick={() => { navigate('/products'); onClose(); }}>
                Shop Now
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product?._id || item._id || item.product} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">₹{item.price}</p>
                  <div className="cart-item-actions">
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => item.quantity > 1 ? updateQty(item.product?._id || item.product, item.quantity - 1) : removeItem(item.product?._id || item.product)}>−</button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.product?._id || item.product, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(item.product?._id || item.product)}>Remove</button>
                  </div>
                </div>
                <p className="cart-item-total">₹{item.price * item.quantity}</p>
              </div>
            ))
          )}
        </div>

        {/* Footer - only if items */}
        {items.length > 0 && (
          <div className="drawer-footer">
            {/* Coupon */}
            <div className="coupon-section">
              <div className="coupon-input-row">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Coupon code (e.g. AROVAA10)"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value.toUpperCase())}
                  disabled={!!couponCode}
                />
                <button
                  className="btn btn-outline btn-sm"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading || !!couponCode}
                >
                  {couponCode ? '✓' : 'Apply'}
                </button>
              </div>
              {couponCode && <p className="coupon-applied">✓ Code "{couponCode}" applied</p>}
            </div>

            {/* Summary */}
            <div className="order-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="summary-row discount-row">
                  <span>Coupon Discount</span>
                  <span>−₹{discount}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shippingCharge === 0 ? '🎉 Free' : `₹${shippingCharge}`}</span>
              </div>
              {shippingCharge > 0 && (
                <p className="free-shipping-hint">Add ₹{499 - (subtotal - discount)} more for free shipping</p>
              )}
              <div className="divider" style={{ margin: '12px 0' }} />
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button id="checkout-btn" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCheckout}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
