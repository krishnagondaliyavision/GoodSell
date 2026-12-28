import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { calculateCartTotal } from "../utils/cartUtils";

export default function CartPage() {
  const { items, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();

  const [address, setAddress] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  const total = calculateCartTotal(items);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!address.trim()) {
      setFormError("Please enter a delivery address.");
      return;
    }

    const id = `GS-${Date.now().toString().slice(-6)}`;

    const newOrder = {
      id,
      userEmail: user?.email,
      items,
      total,
      address: address.trim(),
      date: new Date().toLocaleDateString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("goodsell-orders") || "[]"
      );
      localStorage.setItem(
        "goodsell-orders",
        JSON.stringify([newOrder, ...existing])
      );
    } catch {
      // ignore storage errors
    }

    setOrderId(id);
    clearCart();
  };

  if (orderId) {
    return (
      <main className="container status-box success-box">
        <h1>Order Confirmed!</h1>
        <p>
          Thank you, <strong>{user?.name || "Customer"}</strong>! Your order{" "}
          <strong>{orderId}</strong> has been placed.
        </p>
        <p>Delivering to: {address}</p>
        <div className="btn-row">
          <Link to="/account" className="btn">
            View My Orders
          </Link>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="container status-box">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className="btn btn-primary">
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

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <div key={item.product.id} className="cart-item">
              <img src={item.product.thumbnail} alt={item.product.title} />

              <div className="cart-item-info">
                <h3>{item.product.title}</h3>
                <p>${item.product.price.toFixed(2)} each</p>
                <p className="subtotal">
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

        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Items Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span className="free-tag">Free</span>
          </div>
          <hr />
          <div className="summary-row summary-total">
            <span>Grand Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {!user ? (
            <div className="checkout-login-prompt">
              <p>Please login or create an account to complete your purchase.</p>
              <Link to="/account" className="btn btn-buy btn-full">
                Login / Register to Buy
              </Link>
            </div>
          ) : (
            <form className="form-stack" onSubmit={handlePlaceOrder}>
              <label>
                Delivery Address
                <textarea
                  rows={3}
                  placeholder="House no., Street, City, Pincode"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>
              {formError && <p className="form-error">{formError}</p>}
              <button type="submit" className="btn btn-buy btn-full">
                Place Order (${total.toFixed(2)})
              </button>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}