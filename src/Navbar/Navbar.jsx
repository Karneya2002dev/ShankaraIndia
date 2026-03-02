import React from "react";
import { FaUser, FaSearch, FaHeart, FaShoppingBag } from "react-icons/fa";
import "./header.css";

const Header = () => {
  return (
    <div className="header-container">
      
      {/* TOP BANNER */}
      <div className="top-banner">
        8-step Luxury Skincare Kit worth ₹4,000 on spends above ₹10,000. T&C Apply.
      </div>

      {/* MAIN HEADER */}
      <div className="main-header">
        
        {/* LEFT EMPTY (for balance) */}
        <div className="left-space"></div>

        {/* LOGO */}
        <div className="logo">
          <span>Shankara</span>
        </div>

        {/* RIGHT ICONS */}
        <div className="icons">
          <FaUser />
          <FaSearch />
          <div className="wishlist">
            <FaHeart />
            <span className="badge">0</span>
          </div>
          <FaShoppingBag />
        </div>
      </div>

      {/* NAVBAR */}
      <div className="navbar">
        <span>New Launches</span>
        <span>Gheesutra Collection</span>
        <span>Bestsellers</span>
        <span>Face & Lip</span>
        <span>Body & Hair</span>
        <span>Gifts And Combos</span>
        <span>Shop By Concern</span>
        <span>Shop By Skin Type</span>
        <span>Wellness</span>
      </div>

    </div>
  );
};

export default Header;