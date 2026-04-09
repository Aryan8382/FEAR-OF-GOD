import React from "react";
import "./Cart.css";

export default function Cart({ isOpen, onClose }) {
  return (
    <div className={`cart-overlay ${isOpen ? "show" : ""}`}>
      
      {/* BACKDROP */}
      <div className="cart-backdrop" onClick={onClose}></div>

      {/* SIDEBAR */}
      <div className="cart-drawer">

        {/* HEADER */}
        <div className="cart-header">
          <h2>YOUR BAG</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* CONTENT */}
        <div className="cart-body">
          <p>Your cart is empty</p>
        </div>

        {/* FOOTER */}
        <div className="cart-footer">
          <button className="checkout-btn">CHECKOUT</button>
        </div>

      </div>
    </div>
  );
}