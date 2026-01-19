import React from "react";
import { Link } from "react-router-dom";
import "./SuccessPage.css";

function SuccessPage() {
  return (
    <div className="success-page">
      <h2>🎉 Payment Successful!</h2>
      <p>Thank you for shopping with us. Your order has been placed successfully.</p>
      <Link to="/" className="home-btn">Go to Home</Link>
    </div>
  );
}

export default SuccessPage;
