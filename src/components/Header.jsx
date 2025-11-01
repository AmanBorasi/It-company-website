import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { HiMenu, HiX } from "react-icons/hi";

export default function Header() {
  const loc = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/services", label: "Services" },
    { path: "/technology", label: "Technology" },
    { path: "/case-study", label: "Case Study" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">

        {/* Brand */}
        <div className="brand">
          <Link to="/">A2 Technology</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className={`nav ${isOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              className={loc.pathname === link.path ? "active" : ""}
              to={link.path}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mobile-login-btn">
            <Link to="/login" className="btn small">Login</Link>
          </div>
        </nav>

        {/* Right section */}
        <div className="header-right">
          <Link to="/login" className="btn btn-outline small desktop-only">Login</Link>
          <ThemeToggle />
        </div>

      </div>
    </header>
  );
}
