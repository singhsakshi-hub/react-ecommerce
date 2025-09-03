import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "../component/ProductCard";

const Products = ({ addToCart }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", padding: "2rem" }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default Products;
