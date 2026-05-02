import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const FEATURES = [
  { icon: '🌿', title: 'All Natural', desc: 'Zero artificial flavors or preservatives' },
  { icon: '⚡', title: 'High Protein', desc: '9.7g protein per 100g — snack smart' },
  { icon: '🚚', title: 'Free Shipping', desc: 'On all orders above ₹499' },
  { icon: '♻️', title: 'Eco Packaging', desc: '100% recyclable kraft paper bags' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', loc: 'Mumbai', rating: 5, text: 'The truffle makhana is absolutely divine. Never thought a snack could feel this premium!' },
  { name: 'Rahul M.', loc: 'Delhi', rating: 5, text: 'Peri peri is dangerously addictive. I order 4 packs every week without fail.' },
  { name: 'Ananya K.', loc: 'Bengaluru', rating: 5, text: 'Finally a healthy snack that actually tastes incredible. Arovaa is a game changer.' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products?featured=true')
      .then(res => setFeatured(res.data.products.slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero" id="hero">
        <div className={`hero-bg ${heroLoaded ? 'loaded' : ''}`}>
          <img
            src="/images/hero_banner.png"
            alt="Arovaa Premium Makhana"
            onLoad={() => setHeroLoaded(true)}
          />
          <div className="hero-overlay" />
        </div>

        <div className="container hero-content">
          <span className="hero-eyebrow">Premium Indian Snacking</span>
          <h1 className="hero-title">
            Snack Like<br />
            <span className="gradient-text">Royalty</span>
          </h1>
          <p className="hero-subtitle">
            8 extraordinary flavours of roasted makhana. Zero compromise on taste, quality, or conscience.
          </p>
          <div className="hero-actions">
            <button id="shop-now-btn" className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>
              Shop All Flavours
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => document.getElementById('featured-section').scrollIntoView({ behavior: 'smooth' })}>
              Explore ↓
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-value">8+</span><span className="stat-label">Flavours</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-value">50K+</span><span className="stat-label">Happy Snackers</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-value">4.9★</span><span className="stat-label">Average Rating</span></div>
          </div>
        </div>
      </section>

      {/* ── Features Bar ── */}
      <section className="features-bar">
        <div className="container features-grid">
          {FEATURES.map(f => (
            <div key={f.title} className="feature-item">
              <span className="feature-icon">{f.icon}</span>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="section" id="featured-section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Our Bestsellers</span>
            <h2>Featured <span className="gradient-text">Flavours</span></h2>
            <p>Each flavour is crafted by our culinary team using only the finest ingredients sourced from across India and the world.</p>
          </div>

          {loading ? (
            <div className="loading-screen"><div className="spinner" /></div>
          ) : (
            <div className="products-grid">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button className="btn btn-outline btn-lg" onClick={() => navigate('/products')}>
              View All 8 Flavours →
            </button>
          </div>
        </div>
      </section>

      {/* ── Why Makhana ── */}
      <section className="section why-section">
        <div className="container why-inner">
          <div className="why-content">
            <span className="eyebrow" style={{ color: 'var(--gold)' }}>Ancient Superfood</span>
            <h2>Why <span className="gradient-text">Makhana?</span></h2>
            <p>Lotus seeds have been prized in Ayurveda for centuries. Low in fat, rich in protein, minerals and antioxidants — they are the perfect snack for the modern lifestyle.</p>
            <div className="nutrition-grid">
              {[
                { label: 'Protein', value: '9.7g', per: 'per 100g' },
                { label: 'Calories', value: '347', per: 'per 100g' },
                { label: 'Fiber', value: '14.5g', per: 'per 100g' },
                { label: 'Fat', value: '<1g', per: 'per 100g' },
              ].map(n => (
                <div key={n.label} className="nutrition-card">
                  <span className="nutrition-value">{n.value}</span>
                  <span className="nutrition-label">{n.label}</span>
                  <span className="nutrition-per">{n.per}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="why-image">
            <img src="/images/ghee_roasted.png" alt="Makhana superfood" />
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Real Reviews</span>
            <h2>What Our <span className="gradient-text">Snackers Say</span></h2>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="testimonial-card card">
                <div className="stars" style={{ marginBottom: '12px' }}>{'★'.repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <span className="author-name">{t.name}</span>
                    <span className="author-loc">{t.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready to Snack <span className="gradient-text">Royally?</span></h2>
          <p>Use code <strong style={{ color: 'var(--gold)' }}>WELCOME20</strong> for 20% off your first order above ₹499</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>Start Shopping →</button>
        </div>
      </section>
    </main>
  );
}
