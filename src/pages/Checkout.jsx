import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../styles/Checkout.css";

const Checkout = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const [form, setForm] = useState({
        name: "",
        address: "",
        payment: "cod",
      });

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        clearCart();
        navigate("/thankyou");
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div className="checkout-container">
            <form onSubmit={handleSubmit} className="checkout-form">
                <h2>Checkout</h2>

                <label>
                    Name
                    <input type="text" name="name" value={form.name} onChange={handleChange} required />
                </label>

                <label>
                    Address
                    <textarea name="address" value={form.address} onChange={handleChange} required />
                </label>

                <label>
                    Payment Method
                    <select name="payment" value={form.payment} onChange={handleChange}>
                        <option value="cod">Cash on Delivery</option>
                        <option value="card">Credit/Debit Card</option>
                        <option value="upi">UPI</option>
                    </select>
                </label>

                <button type="submit">Place Order</button>
            </form>
            <div className="order-summary">
                <h3>Order Summary</h3>
                {cartItems.length === 0 ? (
                    <p>No items in cart.</p>
                ) : (
                    <ul>
                        {cartItems.map((item) => (
                            <li key={item.id}>
                                <span>{item.title} x {item.quantity}</span>
                                <span>${item.price * item.quantity}</span>
                            </li>
                        ))}
                    </ul>
                )}
                <h4>Total: ${total.toFixed(2)}</h4>
            </div>
        </div>
    );
};

export default Checkout;
