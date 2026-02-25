import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { setUser } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    setUser(true);
    navigate("/checkout");
  };

  return (
    <div className="center">
      <h2>Login</h2>
      <button onClick={handleLogin}>Login as Guest</button>
    </div>
  );
}

export default Login;