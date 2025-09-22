import React, { useState } from "react";
import "./Footer.css"; // Import your CSS file

function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Email cannot be empty.");
    } else {
      setError("");
      alert("Subscribed successfully!");
    }
  };

  return (
    <footer className="footer">
      <div className="subscription-form">
        <p>Subscribe for CCT Email Updates</p>
        <form onSubmit={handleSubmit}> {/* Add form element */}
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="footer-button" type="submit">
            Subscribe Now
          </button>
          {error && (
            <p className="error-message" style={{ color: "red" }}>
              {error}
            </p>
          )}
        </form>
      </div>
      <div className="footer-content">
        <p className="footer-paragraph">
          ©2025 by MSC Blood Banking. Designed by <a href="https://www.youtube.com/">MSC</a>
        </p>
        <p className="contact">Call us on :: 9132852852, 6301854862</p>
      </div>
    </footer>
  );
}

export default Footer;