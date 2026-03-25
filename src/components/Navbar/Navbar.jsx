import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiMenu, FiX } from 'react-icons/fi';
import useCart from '../../hooks/useCart';
import useWishlist from '../../hooks/useWishlist';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ShopEase
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <li>
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" onClick={() => setMenuOpen(false)}>
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/wishlist" onClick={() => setMenuOpen(false)}>
              <FiHeart />
              Wishlist
              {wishlistCount > 0 && (
                <span className="badge">{wishlistCount}</span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
              <FiShoppingCart />
              Cart
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
