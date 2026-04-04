import React from 'react';
import { ShoppingCart, Search, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <a href="/" className="logo-container" aria-label="ShopSphere Home">
        <svg width="150" height="45" viewBox="0 0 150 55" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logo-grad-ss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#8a2be2" />
              <stop offset="100%" stop-color="#00ced1" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="27" r="15" stroke="url(#logo-grad-ss)" stroke-width="2.5" />
          <path d="M12 22 H28 M12 32 H28 M20 12 V42" stroke="url(#logo-grad-ss)" stroke-width="1.5" opacity="0.6" />
          <path d="M15 25 L18 35 H25 L28 25 M15 25 H28" stroke="url(#logo-grad-ss)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="19" cy="38" r="1.5" fill="url(#logo-grad-ss)" />
          <circle cx="26" cy="38" r="1.5" fill="url(#logo-grad-ss)" />
          <text x="45" y="36" font-family="'Playfair Display', serif" font-weight="bold" font-size="22" fill="#1A1A1A">ShopSphere</text>
        </svg>
      </a>

      {/* Nav Links */}
      <div className="nav-links">
        <a href="#new">New Arrivals</a>
        <a href="#collection">Collection</a>
        <a href="#about">About Us</a>
      </div>

      {/* Icons */}
      <div className="nav-icons">
        <Search size={18} strokeWidth={1} />
        <ShoppingCart size={18} strokeWidth={1} />
        <Menu size={18} strokeWidth={1} className="md-hidden" />
      </div>
    </nav>
  );
};

export default Navbar;
