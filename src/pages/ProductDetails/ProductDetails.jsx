import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { fetchProductById } from '../../services/api';
import useCart from '../../hooks/useCart';
import useWishlist from '../../hooks/useWishlist';
import { formatPrice } from '../../utils/helpers';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="loading">
          <div className="spinner" />
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <div className="error-message">
          <p>{error || 'Product not found'}</p>
          <Link to="/products" className="back-link">
            <FiArrowLeft /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <Link to="/products" className="back-link">
          <FiArrowLeft /> Back to Products
        </Link>

        <motion.div
          className="product-details-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="product-details-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-details-info">
            <span className="product-details-category">
              {product.category}
            </span>
            <h1 className="product-details-title">{product.title}</h1>

            <div className="product-details-rating">
              <FaStar className="star-icon" />
              <span className="rate">{product.rating.rate}</span>
              <span className="count">({product.rating.count} reviews)</span>
            </div>

            <p className="product-details-price">
              {formatPrice(product.price)}
            </p>

            <p className="product-details-description">
              {product.description}
            </p>

            <div className="product-details-actions">
              <button
                className="btn-add-cart"
                onClick={() => addToCart(product)}
              >
                <FiShoppingCart /> Add to Cart
              </button>

              <button
                className={`btn-wishlist ${wishlisted ? 'active' : ''}`}
                onClick={() =>
                  wishlisted
                    ? removeFromWishlist(product.id)
                    : addToWishlist(product)
                }
              >
                <FiHeart />
                {wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
