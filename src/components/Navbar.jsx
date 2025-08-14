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

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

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
    <nav className="w-full bg-white shadow relative">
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
                <div className="relative" ref={dropdownRef}>
                  <FaUserCircle
                    className="text-2xl text-gray-700 hover:text-red-500 cursor-pointer"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  />
                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 shadow-xl rounded-lg w-48 text-black z-[9999]">
                      <NavLink
                        to="/account"
                        className="flex items-center px-4 py-3 hover:bg-gray-50 text-black border-b border-gray-100"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FaUserCircle className="mr-3" /> Manage My Account
                      </NavLink>
                      <NavLink
                        to="/orders"
                        className="flex items-center px-4 py-3 hover:bg-gray-50 text-black border-b border-gray-100"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FaClipboardList className="mr-3" /> My Orders
                      </NavLink>
                      <NavLink
                        to="/cancellations"
                        className="flex items-center px-4 py-3 hover:bg-gray-50 text-black border-b border-gray-100"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FaTimesCircle className="mr-3" /> My Cancellations
                      </NavLink>
                      <NavLink
                        to="/reviews"
                        className="flex items-center px-4 py-3 hover:bg-gray-50 text-black border-b border-gray-100"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FaStar className="mr-3" /> My Reviews
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-3 text-red-600 hover:bg-gray-50 rounded-b-lg"
                      >
                        <FaSignOutAlt className="mr-3" /> Logout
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
