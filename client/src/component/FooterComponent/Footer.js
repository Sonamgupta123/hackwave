import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left">
          <h3>Municipal Services AI</h3>
          <p>
            Making municipal services simple, smart, and accessible for all
            citizens.
          </p>
        </div>

        {/* Middle Section - Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        {/* Right Section - Contact */}
        <div className="footer-right">
          <h4>Contact Us</h4>
          <p>Email: support@municipalai.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Municipal Services AI. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
