import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center md:text-center lg:text-left">
        {/* Exclusive */}
        <div>
          <h2 className="text-xl font-bold mb-2">Exclusive</h2>
          <p className="mb-2">Subscribe</p>
          <p className="text-sm mb-4">Get 10% off your first order</p>
          <form className="mx-auto sm:mx-0 flex items-center border border-gray-500 rounded overflow-hidden text-gray-200 max-w-xs">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 text-black outline-none"
            />
            <button
              type="submit"
              className="bg-white text-black px-4 py-2 font-semibold"
            >
              &rarr;
            </button>
          </form>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-bold mb-3">Support</h3>
          <p className="text-sm mb-2">111 Bijoy sarani, Dhaka,</p>
          <p className="text-sm mb-2">DH 1515, Bangladesh.</p>
          <p className="text-sm mb-2">exclusive@gmail.com</p>
          <p className="text-sm">+88015-88888-9999</p>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-lg font-bold mb-3">Account</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">My Account</a>
            </li>
            <li>
              <a href="#">Login / Register</a>
            </li>
            <li>
              <a href="#">Cart</a>
            </li>
            <li>
              <a href="#">Wishlist</a>
            </li>
            <li>
              <a href="#">Shop</a>
            </li>
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h3 className="text-lg font-bold mb-3">Quick Link</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms Of Use</a>
            </li>
            <li>
              <a href="#">FAQ</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h3 className="text-lg font-bold mb-3">Download App</h3>
          <p className="text-sm mb-2">Save $3 with App New User Only</p>
          <div className="mb-3 flex flex-col sm:flex-row sm:items-start items-center justify-center gap-3">
            <img src="./QrCode.png" alt="QR" className="w-20 mb-2" />
            <div className="flex flex-col gap-2">
              <img
                src="./googleplay.png"
                alt="Google Play"
                className="w-24 mx-auto sm:mx-0"
              />
              <img
                src="./appstore.png"
                alt="App Store"
                className="w-24 mx-auto sm:mx-0"
              />
            </div>
          </div>
          <div className="flex justify-center sm:justify-start gap-4 text-xl mt-4">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-400">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}
