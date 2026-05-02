import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/images/logo.png" alt="Arovaa" />
              <span>AROVAA</span>
            </div>
            <p>Premium flavoured makhana crafted for the modern, health-conscious Indian. Pure ingredients. Extraordinary taste.</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram" className="social-link">📸</a>
              <a href="#" aria-label="Facebook" className="social-link">📘</a>
              <a href="#" aria-label="Twitter" className="social-link">🐦</a>
            </div>
          </div>

          {/* Shop */}
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Flavours</Link></li>
              <li><Link to="/products?category=spicy">Spicy Range</Link></li>
              <li><Link to="/products?category=sweet">Sweet Range</Link></li>
              <li><Link to="/products?category=premium">Premium Range</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              <li><Link to="/orders">Track Order</Link></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Arovaa. All rights reserved. Made with 🌿 in India.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
