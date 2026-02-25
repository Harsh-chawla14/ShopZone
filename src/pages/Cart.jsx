import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      {cart.map((item, index) => (
        <div key={index}>
          <p>{item.title}</p>
          <p>${item.price}</p>
        </div>
      ))}
      <h3>Total: ${total}</h3>
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
}

export default Cart;