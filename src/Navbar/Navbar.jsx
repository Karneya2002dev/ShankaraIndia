import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaSearch,
  FaHeart,
  FaShoppingBag,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import logo from "../assets/shenkara.png";
import { useShop } from "../Home/ShopContext"; // ✅ make sure path is correct

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCart, setShowCart] = useState(false); // ✅ for mini cart

  const { cart, wishlist, removeFromCart, cartTotal } = useShop();

  const navLinks = [
    { name: "New Launches", path: "/new-launches" },
    { name: "Gheesutra Collection", path: "/gheesutra" },
    { name: "Bestsellers", path: "/bestsellers" },
    { name: "Face & Lip", path: "/face-lip" },
    { name: "Body & Hair", path: "/body-hair" },
    { name: "Gifts And Combos", path: "/gifts" },
    { name: "Shop By Concern", path: "/concern" },
    { name: "Shop By Skin Type", path: "/skin-type" },
    { name: "Wellness", path: "/wellness" },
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
        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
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

          {/* ❤️ WISHLIST */}
          <Link to="/wishlist" className="relative cursor-pointer">
            <FaHeart className="text-xl" />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#c65d2e] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* 🛒 CART WITH MINI DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setShowCart(true)}
            onMouseLeave={() => setShowCart(false)}
          >
            <Link to="/cart" className="relative cursor-pointer">
              <FaShoppingBag className="text-xl" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#c65d2e] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* MINI CART */}
            {showCart && (
              <div className="absolute right-0 mt-4 w-80 bg-white shadow-xl rounded-lg p-4 z-50">
                <h3 className="font-semibold mb-3">Shopping Cart</h3>

                {cart.length === 0 ? (
                  <p className="text-sm text-gray-500">Cart is empty</p>
                ) : (
                  <>
                    <div className="max-h-60 overflow-y-auto">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center mb-3 border-b pb-2"
                        >
                          <div>
                            <p className="text-sm">{item.name}</p>
                            <p className="text-xs text-gray-500">
                              ₹{item.price}
                            </p>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 text-xs"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* TOTAL */}
                    <div className="mt-4 border-t pt-3 flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>₹{cartTotal}</span>
                    </div>

                    <Link
                      to="/cart"
                      className="block text-center mt-4 bg-[#c65d2e] text-white py-2 rounded hover:bg-[#a84d26]"
                    >
                      View Cart
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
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
      <div
        className={`fixed inset-0 bg-white z-50 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-medium text-[#7a5c2e]">
              Menu
            </span>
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