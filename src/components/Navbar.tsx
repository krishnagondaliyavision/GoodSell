import {Link} from "react-router-dom";
import {useCart} from "../context/CartContext";

export default function Navbar() {
  const { items } = useCart();
  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/">GoodSell</Link>
      <Link to="/cart">Cart ({count})</Link>
    </nav>
  )
}