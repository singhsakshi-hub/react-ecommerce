import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import "../styles/Home.css";

const Home = () => {
  const featured = products.slice(0, 3);

  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to ShopEasy 🛒</h1>
        <p>Your one-stop shop for amazing products at the best prices!</p>
        <Link to="/products" className="shop-now-btn">
          Shop Now
        </Link>
      </section>

      <section className="featured">
        <h2>Featured Products</h2>
        <div className="featured-grid">
          {featured.map((product) => (
            <div key={product.id} className="featured-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <Link to={`/product/${product.id}`} className="view-details">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
