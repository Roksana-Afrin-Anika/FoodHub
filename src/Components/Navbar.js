import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        🍽️ FoodHub
      </Link>
      <Link to="/cart" className="cart-link">
        🛒 Cart
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
      </Link>
    </nav>
  );
}

export default Navbar;
