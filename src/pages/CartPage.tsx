import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { calculateCartTotal } from "../utils/cartUtils";

export default function CartPage() {
  const { items, updateQuantity } = useCart();
  const total = calculateCartTotal(items);

  if (items.length === 0) {
    return (
      <main className="container status-box">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className="btn">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>
      <h1>Your Cart</h1>

      <div className="cart-list">
        {items.map((item) => (
          <div key={item.product.id} className="cart-item">
            <img src={item.product.thumbnail} alt={item.product.title} />

            <div className="cart-item-info">
              <h3>{item.product.title}</h3>
              <p>${item.product.price.toFixed(2)} each</p>
              <p>
                Subtotal: ${(item.product.price * item.quantity).toFixed(2)}
              </p>
            </div>

            <div className="qty-controls">
              <button
                className="btn-sm"
                onClick={() =>
                  updateQuantity(item.product.id, item.quantity - 1)
                }
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                className="btn-sm"
                onClick={() =>
                  updateQuantity(item.product.id, item.quantity + 1)
                }
              >
                +
              </button>
            </div>

            <button
              className="btn-remove"
              onClick={() => updateQuantity(item.product.id, 0)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Total: ${total.toFixed(2)}</h2>
      </div>
    </main>
  );
}