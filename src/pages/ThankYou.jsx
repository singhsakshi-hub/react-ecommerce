import React from "react";
import { Link } from "react-router-dom";
import "../styles/ThankYou.css";

const ThankYou = () => {
  return (
    <div className="thankyou-container">
      <h1>Thank You for Your Order!</h1>
      <p>Your order has been placed successfully. We’ll deliver it soon 🚚</p>
      <Link to="/products" className="thankyou-btn">
        Continue Shopping
      </Link>
    </div>
  );
};

export default ThankYou;
