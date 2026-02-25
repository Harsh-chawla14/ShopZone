import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to ShopZone</h1>
        <p>
          Discover premium quality products at unbeatable prices.
          Shop smart. Shop easy.
        </p>
        <Link to="/shop">
          <button className="primary-btn">Start Shopping</button>
        </Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Wide Collection</h3>
          <p>Explore products across multiple categories.</p>
        </div>

        <div className="feature-card">
          <h3>Fast Delivery</h3>
          <p>Quick and reliable shipping experience.</p>
        </div>

        <div className="feature-card">
          <h3>Secure Shopping</h3>
          <p>Your data and payments are completely safe.</p>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to explore?</h2>
        <Link to="/shop">
          <button className="primary-btn">Browse Products</button>
        </Link>
      </section>
    </div>
  );
}

export default Home;