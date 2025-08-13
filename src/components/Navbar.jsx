import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaStar,
  FaTimesCircle,
  FaShoppingCart,
  FaUserCircle,
  FaClipboardList,
  FaBars,
  FaTimes,
  FaSearch,
  FaSignOutAlt,
} from "react-icons/fa";
import { auth } from "../firebase/config";
import { clearUser } from "../redux/authSlice";

const Navbar = () => {
  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector((state) => state.cart?.items?.length || 0);
  const wishlistCount = useSelector(
    (state) => state.wishlist?.items?.length || 0
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    await auth.signOut();
    dispatch(clearUser());
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `px-2 py-2 font-medium ${
      isActive ? "underline text-red-600" : "text-gray-700 hover:text-red-500"
    }`;

  return (
    <nav className="w-full bg-white shadow overflow-x-hidden">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20 lg:px-20">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink
            to="/"
            className="text-sm md:text-base lg:text-lg font-bold text-black pr-1"
          >
            Exclusive
          </NavLink>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-xl text-black"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Menu */}
          <div
            className={`flex flex-col md:flex-row md:items-center w-full md:w-auto ${
              mobileMenuOpen ? "flex mt-3" : "hidden md:flex"
            }`}
          >
            {/* Nav Links */}
            <div className="flex flex-col md:flex-row md:items-center md:space-x-1 text-sm md:text-base lg:text-lg">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
              {!user ? (
                <>
                  <NavLink to="/login" className={navLinkClass}>
                    Login
                  </NavLink>
                  <NavLink to="/signup" className={navLinkClass}>
                    Sign Up
                  </NavLink>
                </>
              ) : null}
            </div>

            {/* Search & Icons */}
            <div className="flex items-center ml-4 md:ml-6 lg:ml-12  gap-3 md:gap-4">
              {/* Search bar  */}
              <div className="relative hidden sm:flex bg-gray-100 rounded px-2 py-1 items-center">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent focus:outline-none w-40 md:w-49 text-black"
                />

                <FaSearch className="text-gray-500 mr-2" />
              </div>

              {/* Wishlist */}
              <div className="relative">
                <FaHeart
                  className={`text-xl cursor-pointer ${
                    user ? "text-gray-700 hover:text-red-500" : "text-gray-400"
                  }`}
                  onClick={() =>
                    user ? navigate("/wishlist") : navigate("/signup")
                  }
                />
                {user && wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </div>

              {/* Cart */}
              <div className="relative">
                <FaShoppingCart
                  className={`text-xl cursor-pointer ${
                    user ? "text-gray-700 hover:text-red-500" : "text-gray-400"
                  }`}
                  onClick={() =>
                    user ? navigate("/cart") : navigate("/signup")
                  }
                />
                {user && cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>

              {/* User Icon + Dropdown */}
              {user && (
                <div className="relative z-50">
                  <FaUserCircle
                    className="text-2xl text-gray-700 hover:text-red-500 cursor-pointer"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  />
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 bg-white/90 backdrop-blur-md shadow-lg rounded w-48 text-black">
                      <NavLink
                        to="/account"
                        className="flex items-center px-1 py-2 hover:bg-gray-100 text-black"
                      >
                        <FaUserCircle className="mr-2" /> Manage My Account
                      </NavLink>
                      <NavLink
                        to="/orders"
                        className="flex items-center px-4 py-2 hover:bg-gray-100 text-black"
                      >
                        <FaClipboardList className="mr-2" /> My Orders
                      </NavLink>
                      <NavLink
                        to="/cancellations"
                        className="flex items-center px-4 py-2 hover:bg-gray-100 text-black"
                      >
                        <FaTimesCircle className="mr-2" /> My Cancellations
                      </NavLink>
                      <NavLink
                        to="/reviews"
                        className="flex items-center px-4 py-2 hover:bg-gray-100 text-black"
                      >
                        <FaStar className="mr-2" /> My Reviews
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                      >
                        <FaSignOutAlt className="mr-2" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
