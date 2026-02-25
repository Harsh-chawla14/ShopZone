import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart, user, setUser } = useContext(CartContext);

  const handleLogout = () => {
    setUser(false);
  };

  return (
    <nav className="navbar">
      <h2>ShopZone</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart ({cart.length})</Link>

        {user && <Link to="/checkout">Checkout</Link>}

        {!user ? (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        ) : (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;