import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="nav">
      <Link to="/" className="logo">ShopKart</Link>
      <nav>
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/cart">Cart <span className="badge">{count}</span></NavLink>
      </nav>
    </header>
  );
}
