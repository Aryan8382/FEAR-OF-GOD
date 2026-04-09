import React, { useState } from "react";
import "../pages/Login.css";

export default function Login() {
  const [email, setEmail] = useState("");

  return (
    <div className="login-page">

      {/* LOGO */}
      <div className="login-logo">
        <h1>FEAR OF GOD</h1>
      </div>

      {/* TITLE */}
      <h2 className="login-title">Sign in</h2>
      <p className="login-sub">Sign in or create an account</p>

      {/* FORM */}
      <form className="login-form">

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Continue</button>

        <label className="checkbox">
          <input type="checkbox" />
          Email me with news and offers
        </label>

      </form>

      {/* FOOTER */}
      <p className="terms">
        By continuing, you agree to our Terms of Service
      </p>

    </div>
  );
}