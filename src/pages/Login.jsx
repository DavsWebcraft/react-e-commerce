import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset error state

    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      navigate("/"); // Navigate to home page after login
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      {/* Left Image Section */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-[#eaf5f8] p-4">
        <img
          src="./signup.png"
          alt="Shopping Cart with Phone"
          className="w-full max-w-md object-contain"
        />
      </div>

      {/* Right Form Section */}
      <div className="w-full md:w-1/2 flex justify-center items-center p-8 bg-white">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md"
          autoComplete="off"
        >
          <h2 className="text-2xl font-semibold text-gray-900 mb-5">
            Log in to Exclusive
          </h2>
          <p className="text-sm text-gray-600 mb-6">Enter your details below</p>

          {error && (
            <div className="mb-4 text-sm text-red-600 text-center">{error}</div>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email or Phone Number"
            value={form.email}
            onChange={handleChange}
            required
            className="text-black w-full border-b border-gray-300 outline-none py-2 mb-5"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="text-black w-full border-b border-gray-300 outline-none py-2"
          />

          <div className="flex items-center justify-between my-5">
            <button
              type="submit"
              className="bg-red-500 text-white px-8 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Login
            </button>

            <Link
              to="/forgot-password"
              className="text-sm text-red-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
