import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

function CheckoutPage({ cart, setCart }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: "",
    wallet: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCart([]);
    navigate("/success"); // ✅ redirect to success page
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      <p>Total Items: {cart.length}</p>
      <p>Total Price: ₹{totalPrice}</p>

      <form onSubmit={handleSubmit}>
        {/* Shipping Info */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Shipping Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        {/* Payment Method Selection */}
        <div className="payment-methods">
          <label>
            <input
              type="radio"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Debit/Credit Card
          </label>
          <label>
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI
          </label>
          <label>
            <input
              type="radio"
              value="wallet"
              checked={paymentMethod === "wallet"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Wallet (Paytm/PhonePe)
          </label>
          <label>
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
        </div>

        {/* Conditional Inputs */}
        {paymentMethod === "card" && (
          <>
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              value={formData.cardNumber}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              value={formData.expiry}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="cvv"
              placeholder="CVV"
              value={formData.cvv}
              onChange={handleChange}
              required
            />
          </>
        )}

        {paymentMethod === "upi" && (
          <input
            type="text"
            name="upiId"
            placeholder="Enter UPI ID (e.g. name@bank)"
            value={formData.upiId}
            onChange={handleChange}
            required
          />
        )}

        {paymentMethod === "wallet" && (
          <select
            name="wallet"
            value={formData.wallet}
            onChange={handleChange}
            required
          >
            <option value="">Select Wallet</option>
            <option value="Paytm">Paytm</option>
            <option value="PhonePe">PhonePe</option>
            <option value="GooglePay">Google Pay</option>
          </select>
        )}

        {paymentMethod === "cod" && (
          <p className="cod-note">You will pay in cash upon delivery 📦</p>
        )}

        <button type="submit">Pay Now</button>
      </form>
    </div>
  );
}

export default CheckoutPage;
