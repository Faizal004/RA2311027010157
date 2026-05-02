import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Please login to add items'); navigate('/login'); return; }
    try {
      await addToCart(product._id);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add to cart');
    }
  };

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

  return (
    <article className="product-card card" onClick={() => navigate(`/products/${product.slug}`)}>
      {/* Badges */}
      <div className="product-badges">
        {product.featured && <span className="badge badge-gold">Featured</span>}
        {discount > 0 && <span className="badge" style={{ background: 'rgba(224,82,82,0.15)', color: 'var(--error)' }}>{discount}% OFF</span>}
        {!product.inStock && <span className="badge badge-red">Out of Stock</span>}
      </div>

      {/* Image */}
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
        <div className="product-img-overlay">
          <button
            id={`view-${product.slug}`}
            className="btn btn-outline btn-sm"
            onClick={(e) => { e.stopPropagation(); navigate(`/products/${product.slug}`); }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="product-info">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <span className="product-weight">{product.weight}</span>
        </div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-rating">
          <span className="stars">{stars}</span>
          <span className="rating-value">{product.rating}</span>
          <span className="rating-count">({product.reviews})</span>
        </div>

        <div className="product-footer">
          <div className="product-price">
            <span className="price">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="price-original">₹{product.originalPrice}</span>
            )}
          </div>
          <button
            id={`add-cart-${product.slug}`}
            className="btn btn-primary btn-sm add-cart-btn"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            {product.inStock ? '+ Cart' : 'Sold Out'}
          </button>
        </div>
      </div>
    </article>
  );
}
