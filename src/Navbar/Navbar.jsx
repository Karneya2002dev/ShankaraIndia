import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaSearch, FaHeart, FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/shenkara.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "New Launches", path: "/new-launches" },
    { name: "Gheesutra Collection", path: "/gheesutra" },
    { name: "Bestsellers", path: "/bestsellers" },
    { name: "Face & Lip", path: "/face-lip" },
    { name: "Body & Hair", path: "/body-hair" },
    { name: "Gifts And Combos", path: "/gifts" },
    { name: "Shop By Concern", path: "/concern" },
    { name: "Shop By Skin Type", path: "/skin-type" },
    { name: "Wellness", path: "/wellness" }
  ];

  return (
    <div className="w-full font-serif bg-white">

      {/* TOP BANNER */}
      <div className="bg-[#c65d2e] text-white text-center py-2 text-[11px] md:text-sm tracking-wide">
        Enjoy FLAT 15% OFF on Gift Sets. T&C apply.
      </div>

      {/* MAIN HEADER */}
      <div className="relative flex items-center justify-between px-6 md:px-12 py-6">

        {/* MOBILE MENU ICON */}
        <div
          className="md:hidden text-[#c65d2e] text-2xl cursor-pointer"
          onClick={() => setIsMenuOpen(true)}
        >
          <FaBars />
        </div>

        {/* LOGO */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <img
            src={logo}
            alt="Shankara Logo"
            className="w-[110px] md:w-[130px] object-contain"
          />
        </Link>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-4 md:gap-6 text-[#c65d2e] ml-auto">
          <FaUser className="hidden md:block cursor-pointer text-xl" />
          <FaSearch className="cursor-pointer text-xl" />

          <div className="relative cursor-pointer">
            <FaHeart className="text-xl" />
            <span className="absolute -top-2 -right-2 bg-[#c65d2e] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </div>

          <FaShoppingBag className="text-xl cursor-pointer" />
        </div>
      </div>

      {/* DESKTOP NAV */}
      <nav className="hidden md:flex justify-center flex-wrap gap-x-8 gap-y-2 py-4 px-4 text-[#c65d2e] text-[14px] uppercase tracking-wider font-light border-t border-gray-100">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="hover:text-[#7a5c2e] transition duration-200"
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 bg-white z-50 transform transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} md:hidden`}>
        <div className="p-6">

          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-medium text-[#7a5c2e]">Menu</span>
            <FaTimes
              className="text-[#c65d2e] text-2xl cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            />
          </div>

          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-[#c65d2e] text-lg border-b border-gray-50 pb-2"
              >
                {link.name}
              </Link>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};

export default Header;