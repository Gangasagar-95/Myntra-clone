import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MYNTRA</div>
      <ul className="nav-links">
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
        <li>Home & Living</li>
        <li>Beauty</li>
      </ul>
      <input
        type="search"
        className="search-bar"
        placeholder="Search for products, brands and more"
      />
      <div className="nav-icons">
        <span>Profile</span>
        <span>Wishlist</span>
        <span>Bag</span>
      </div>
    </nav>
  );
}

export default Navbar;
