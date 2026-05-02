import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <>
      <header id="navbar" className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <img src="/images/logo.png" alt="Arovaa" className="logo-img" />
            <span className="logo-text">AROVAA</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar-links">
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
            <Link to="/products" className={location.pathname === '/products' ? 'active' : ''}>Shop</Link>
            {user && <Link to="/orders" className={location.pathname === '/orders' ? 'active' : ''}>Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin" className={`${location.pathname === '/admin' ? 'active' : ''} admin-link`}>Admin</Link>}
          </nav>

          {/* Right side */}
          <div className="navbar-right">
            {/* Cart */}
            <button id="cart-btn" className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Cart">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </button>

            {/* User */}
            {user ? (
              <div className="user-menu">
                <button className="icon-btn user-avatar-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
                </button>
                {userMenuOpen && (
                  <div className="dropdown">
                    <div className="dropdown-header">
                      <span className="dropdown-name">{user.name}</span>
                      <span className="dropdown-email">{user.email}</span>
                    </div>
                    <Link to="/orders" className="dropdown-item">📦 My Orders</Link>
                    {user.role === 'admin' && <Link to="/admin" className="dropdown-item">⚙️ Admin Panel</Link>}
                    <button className="dropdown-item danger" onClick={handleLogout}>🚪 Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" id="login-nav-btn" className="btn btn-outline btn-sm">Sign In</Link>
            )}

            {/* Hamburger */}
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <span className={menuOpen ? 'open' : ''}></span>
              <span className={menuOpen ? 'open' : ''}></span>
              <span className={menuOpen ? 'open' : ''}></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            <Link to="/">Home</Link>
            <Link to="/products">Shop All</Link>
            {user && <Link to="/orders">My Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
            {!user && <Link to="/login">Sign In</Link>}
            {user && <button onClick={handleLogout}>Logout</button>}
          </div>
        )}
      </header>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
