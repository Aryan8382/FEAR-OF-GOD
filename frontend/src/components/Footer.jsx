import React, { useState } from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
    const [countryOpen, setCountryOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState("INDIA (INR ₹)");

    const countries = [
        "INDIA (INR ₹)",
        "ALBANIA (ALL L)",
        "ALGERIA (DZD د.ج)",
        "ANDORRA (EUR €)",
        "ANGOLA (AOA KZ)",
        "ANGUILLA (XCD $)",
        "USA (USD $)",
        "UK (GBP £)"
    ];

    return (
        <footer className="footer">
            <div className="footer-inner">

                {/* LEFT - Newsletter */}
                <div className="newsletter">
                    <p className="newsletter-title">Join the Conversation</p>
                    <form className="newsletter-form">
                        <input type="email" placeholder="EMAIL ADDRESS" />
                        <button className="arrow-btn">→</button>
                    </form>
                </div>

                {/* Country */}
                <div className="country-dropdown">
                    <button
                        className="disclosure-btn"
                        onClick={() => setCountryOpen(!countryOpen)}
                    >
                        {selectedCountry}
                        <span className={`caret ${countryOpen ? "up" : ""}`}>▲</span>
                    </button>

                    {countryOpen && (
                        <ul className="dropdown-list">
                            {countries.map((c) => (
                                <li key={c}>
                                    <button onClick={() => {
                                        setSelectedCountry(c);
                                        setCountryOpen(false);
                                    }}>
                                        {c}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* CENTER LINKS */}
                <div className="footer-links">
                    <Link to="/contact">CONTACT</Link>
                    <Link to="/client-services">CLIENT SERVICES</Link>
                    <Link to="/legal">LEGAL NOTICES</Link>
                    <Link to="/supply-chain">SUPPLY CHAINS ACT</Link>
                    <Link to="/social">SOCIAL</Link>
                </div>

                {/* RIGHT */}
                <div className="privacy-toggle-container">
                    <button id="ot-sdk-btn" className="ot-sdk-show-settings">Do Not Sell My Personal Information</button>
                </div>

            </div>
        </footer>
    );
};

export default Footer;