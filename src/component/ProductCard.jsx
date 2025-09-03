import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`} className="view-details">
        View Details
      </Link>
      <br></br>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
