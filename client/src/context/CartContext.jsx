import { createContext, useContext, useEffect, useReducer } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const initialState = { items: [], couponCode: '', discount: 0, loading: false };

function cartReducer(state, action) {
  switch (action.type) {
    case 'SET_CART':    return { ...state, ...action.payload, loading: false };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'CLEAR':       return { ...initialState };
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { user } = useAuth();

  // Fetch cart when user logs in
  useEffect(() => {
    if (user) fetchCart();
    else dispatch({ type: 'CLEAR' });
  }, [user]);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      dispatch({ type: 'SET_CART', payload: res.data.cart });
    } catch {}
  };

  const addToCart = async (productId, quantity = 1) => {
    const res = await api.post('/cart/add', { productId, quantity });
    dispatch({ type: 'SET_CART', payload: res.data.cart });
  };

  const updateQty = async (productId, quantity) => {
    const res = await api.put('/cart/update', { productId, quantity });
    dispatch({ type: 'SET_CART', payload: res.data.cart });
  };

  const removeItem = async (productId) => {
    const res = await api.delete(`/cart/remove/${productId}`);
    dispatch({ type: 'SET_CART', payload: res.data.cart });
  };

  const clearCart = async () => {
    await api.delete('/cart/clear');
    dispatch({ type: 'CLEAR' });
  };

  const applyCoupon = async (code) => {
    const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
    const res = await api.post('/coupons/validate', { code, orderAmount: subtotal });
    dispatch({ type: 'SET_CART', payload: { couponCode: code, discount: res.data.coupon.discountAmount } });
    return res.data.coupon;
  };

  const itemCount = state.items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingCharge = subtotal - state.discount >= 499 ? 0 : (state.items.length ? 49 : 0);
  const total = subtotal - state.discount + shippingCharge;

  return (
    <CartContext.Provider value={{
      ...state, itemCount, subtotal, shippingCharge, total,
      addToCart, updateQty, removeItem, clearCart, applyCoupon, fetchCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}
