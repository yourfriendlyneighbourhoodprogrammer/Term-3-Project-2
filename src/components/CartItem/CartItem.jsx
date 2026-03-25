import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="cart-item-details">
        <h3 className="cart-item-title">{item.title}</h3>
        <p className="cart-item-price">{formatPrice(item.price)}</p>
      </div>

      <div className="cart-item-quantity">
        <button
          className="qty-btn"
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
          disabled={item.quantity <= 1}
          aria-label="Decrease quantity"
        >
          <FiMinus />
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button
          className="qty-btn"
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          <FiPlus />
        </button>
      </div>

      <div className="cart-item-total">
        {formatPrice(item.price * item.quantity)}
      </div>

      <button
        className="cart-item-remove"
        onClick={() => removeFromCart(item.productId)}
        aria-label="Remove item"
      >
        <FiTrash2 />
      </button>
    </div>
  );
};

export default CartItem;
