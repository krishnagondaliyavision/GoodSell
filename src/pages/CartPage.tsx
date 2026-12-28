import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, updateQuantity } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div>
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Browse products</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">← Back to Products</Link>
      <h1>Your Cart</h1>

      {items.map((item) => (
        <div key={item.product.id} className="card">
          <img src={item.product.thumbnail} alt={item.product.title} width="80" />
          <h3>{item.product.title}</h3>
          <p>Price: ${item.product.price}</p>

          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
            −
          </button>
          <span> {item.quantity} </span>
          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
            +
          </button>
          <button onClick={() => updateQuantity(item.product.id, 0)}>
            Remove
          </button>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>
    </div>
  );
}