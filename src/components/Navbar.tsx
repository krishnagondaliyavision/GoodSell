import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { calculateCartCount } from "../utils/cartUtils";

export default function Navbar() {
  const { items } = useCart();
  const { user } = useAuth();
  const count = calculateCartCount(items);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          GoodSell
        </Link>

        <nav className="nav-links">
          <Link to="/" className="nav-link">
            Products
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart <span className="badge">{count}</span>
          </Link>
          <Link to="/account" className="nav-link account-link">
            {user ? `Hi, ${user.name.split(" ")[0]}` : "Login / Register"}
          </Link>
        </nav>
      </div>
    </header>
  );
}