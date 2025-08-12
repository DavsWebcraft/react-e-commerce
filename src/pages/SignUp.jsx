import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authSlice";
import { signInWithPopup } from "firebase/auth";
import { googleProvider } from "../firebase/config";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const validateForm = () => {
    if (!email || !password) {
      setError("All fields are required.");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format.");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }
    return true;
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      dispatch(setUser({ uid: user.uid, email: user.email }));
      navigate("/"); // redirect to homepage or wherever
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      dispatch(setUser({ uid: user.uid, email: user.email }));
      navigate("/login");
    } catch (err) {
      setError(err.message);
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
        <form onSubmit={handleSignup} className="w-full max-w-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Create an account
          </h2>
          <p className="text-sm text-gray-600 mb-6">Enter your details below</p>

          {error && (
            <div className="mb-4 text-sm text-red-600 text-center">{error}</div>
          )}

          <input
            type="text"
            placeholder="Name"
            className="text-black w-full mb-4 px-4 py-3 border-b-2 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />

          <input
            type="email"
            placeholder="Email or Phone Number"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            className="text-black w-full mb-4 px-4 py-3 border-b-2 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value.trim())}
            className="text-black w-full mb-6 px-4 py-3 border-b-2 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-3 rounded hover:bg-red-600 transition duration-200 font-medium"
          >
            Create Account
          </button>

          {/* Google Button */}
          <div className="mt-4 w-full">
            <button
              type="button"
              onClick={handleGoogleSignup}
              className="w-full border-2 border-black py-3 rounded flex justify-center items-center gap-3 hover:bg-gray-50 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-sm text-gray-700 font-medium">
                Sign up with Google
              </span>
            </button>
          </div>

          {/* Login Link */}
          <p className="mt-6 text-sm text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-gray-900 underline font-medium">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
