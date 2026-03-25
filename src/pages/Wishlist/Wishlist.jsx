import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import useWishlist from '../../hooks/useWishlist';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (item) => {
    addToCart({
      id: item.productId,
      title: item.title,
      price: item.price,
      image: item.image,
    });
    removeFromWishlist(item.productId);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="wishlist-container">
          <div className="wishlist-empty">
            <FiHeart size={64} color="#ccc" />
            <h2>Your wishlist is empty</h2>
            <p>Save products you love for later.</p>
            <Link to="/products" className="browse-btn">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <h1>
          My Wishlist{' '}
          <span className="wishlist-count">({wishlistItems.length})</span>
        </h1>

        <motion.div
          className="wishlist-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {wishlistItems.map((item) => (
            <div key={item.productId} className="wishlist-card">
              <Link
                to={`/products/${item.productId}`}
                className="wishlist-card-link"
              >
                <div className="wishlist-card-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="wishlist-card-info">
                  <span className="wishlist-card-category">
                    {item.category}
                  </span>
                  <h3>{item.title}</h3>
                  {item.rating && (
                    <div className="wishlist-card-rating">
                      <FaStar className="star-icon" />
                      <span>{item.rating.rate}</span>
                    </div>
                  )}
                  <p className="wishlist-card-price">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </Link>
              <div className="wishlist-card-actions">
                <button
                  className="move-to-cart-btn"
                  onClick={() => handleMoveToCart(item)}
                >
                  <FiShoppingCart /> Move to Cart
                </button>
                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(item.productId)}
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Wishlist;
