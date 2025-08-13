import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, form.email, form.password);
      const user = userCredential.user;
      
      // Dispatch user to Redux store
      dispatch(setUser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
      }));
      
      navigate("/"); // Navigate to home page after login
    } catch (err) {
      console.error("Login error:", err);
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        setError("Invalid email or password");
      } else if (err.code === "auth/invalid-email") {
        setError("Invalid email format");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many failed attempts. Please try again later.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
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
            <div className="mb-4 text-sm text-red-600 text-center bg-red-50 p-3 rounded">
              {error}
            </div>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email or Phone Number"
            value={form.email}
            onChange={handleChange}
            required
            disabled={loading}
            className="text-black w-full border-b border-gray-300 outline-none py-2 mb-5 disabled:opacity-50"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            disabled={loading}
            className="text-black w-full border-b border-gray-300 outline-none py-2 disabled:opacity-50"
          />

          <div className="flex items-center justify-between my-5">
            <button
              type="submit"
              disabled={loading}
              className="bg-red-500 text-white px-8 py-2 rounded-lg hover:bg-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <Link
              to="/forgot-password"
              className="text-sm text-red-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link to="/signup" className="text-red-600 hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
