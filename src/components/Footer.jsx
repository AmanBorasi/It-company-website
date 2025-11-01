import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container footer-container">
          
          {/* Brand */}
          <div className="footer-col brand-col">
            <h2 className="footer-logo">A2 Technology</h2>
            <p className="footer-desc">
              Transforming digital experiences with innovative technology.
            </p>
            <div className="footer-social">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li><Link to="#">Web Development</Link></li>
              <li><Link to="#">Cloud & DevOps</Link></li>
              <li><Link to="#">AI & Data Engineering</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h3 className="footer-title">Contact</h3>
            <ul className="footer-contact">
              <li>📧 support@a2technology.com</li>
              <li>📞 +91 96853 36848</li>
              <li>📍 Indore, India</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} A2 Technology — All Rights Reserved</p>
      </div>
    </footer>
  );
}
