import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${slug}`)
      .then(res => setProduct(res.data.product))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAdd = async () => {
    if (!user) { toast.error('Please login first'); navigate('/login'); return; }
    setAdding(true);
    try {
      await addToCart(product._id, qty);
      toast.success(`${product.name} × ${qty} added!`);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error adding to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="loading-screen" style={{ paddingTop: '120px' }}><div className="spinner" /></div>;
  if (!product) return null;

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/products')}>← Back to Shop</button>

        <div className="detail-grid">
          {/* Image */}
          <div className="detail-image-wrap">
            {discount > 0 && <span className="detail-badge">{discount}% OFF</span>}
            <img src={product.image} alt={product.name} className="detail-image" />
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-meta">
              <span className="badge badge-gold">{product.category}</span>
              <span className="detail-weight">{product.weight}</span>
            </div>

            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
              <span>{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="detail-price-row">
              <span className="price" style={{ fontSize: '2rem' }}>₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="price-original" style={{ fontSize: '1.1rem' }}>₹{product.originalPrice}</span>
              )}
              {discount > 0 && <span className="badge" style={{ background: 'rgba(224,82,82,0.15)', color: 'var(--error)' }}>Save ₹{product.originalPrice - product.price}</span>}
            </div>

            <p className="detail-desc">{product.longDescription || product.description}</p>

            {/* Qty + Add */}
            <div className="detail-actions">
              <div className="qty-controls">
                <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span className="qty-value">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <button
                id="add-to-cart-detail"
                className="btn btn-primary btn-lg"
                onClick={handleAdd}
                disabled={!product.inStock || adding}
                style={{ flex: 1 }}
              >
                {adding ? '...' : product.inStock ? '+ Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            {/* Ingredients */}
            <div className="detail-section">
              <h3>Ingredients</h3>
              <div className="ingredients-list">
                {product.ingredients?.map(ing => (
                  <span key={ing} className="ingredient-tag">{ing}</span>
                ))}
              </div>
            </div>

            {/* Nutrition */}
            <div className="detail-section">
              <h3>Nutrition (per 100g)</h3>
              <div className="nutrition-table">
                {[
                  ['Calories', product.nutritionPer100g?.calories, 'kcal'],
                  ['Protein', product.nutritionPer100g?.protein, 'g'],
                  ['Carbohydrates', product.nutritionPer100g?.carbs, 'g'],
                  ['Fat', product.nutritionPer100g?.fat, 'g'],
                  ['Fiber', product.nutritionPer100g?.fiber, 'g'],
                ].map(([label, val, unit]) => (
                  <div key={label} className="nutrition-row">
                    <span>{label}</span>
                    <span className="nutrition-val">{val}{unit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-perks">
              <span>✓ No Artificial Colors</span>
              <span>✓ Gluten Free</span>
              <span>✓ Vegan Friendly</span>
              <span>✓ Made in India</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
