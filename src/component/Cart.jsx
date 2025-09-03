import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Cart.css";

const Cart = () => {

  const { cartItems, updateQuantity } = useContext(CartContext);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? <p>Cart is empty</p> : null}
      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            margin: "10px 0",
            alignItems: "center",
            borderBottom: "1px solid #ddd",
            paddingBottom: "10px",
          }}
        >
          <p>{item.title}</p>
          <p>${item.price}</p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => updateQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
          </div>
          <p>${item.price * item.quantity}</p>
        </div>
      ))}
       {cartItems.length > 0 && (
        <h3 style={{ marginTop: "20px" }}>Total: ${total.toFixed(2)}</h3>
      )}
    </div>
  );
};

export default Cart;
