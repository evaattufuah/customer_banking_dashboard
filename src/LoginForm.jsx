// LoginForm.jsx
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import AutoPlaySlider from "./AutoPlaySlider";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log("Login successful");
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Left Side - Branding */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden min-h-[500px]"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Semi-transparent overlay for text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-70 z-0"></div>

        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-cyan-400">
              EvaRichy Bank
            </span>
            {/* <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-yellow-400">
              EvaRichy Bank
            </span> */}
          </h1>

          {/* Optional: Tagline */}
          <p className="text-gray-200  max-w-md mx-auto text-sm sm:text-base">
            Secure, fast, and future-ready banking at your fingertips.
          </p>

          {/* Slider sits above overlay */}
        </div>
        <div className="relative mt-5 z-10 text-center w-full h-full">
          <AutoPlaySlider />
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-10 lg:px-8">
        <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700 transition-all">
          <form onSubmit={handleLogin} className="p-8 space-y-6">
            <h2 className="text-3xl font-semibold text-center text-white">
              Welcome back!
            </h2>

            {error && (
              <p className="py-3 px-4 text-center text-red-300 bg-red-900 bg-opacity-30 rounded-lg border border-red-700 text-sm">
                {error}
              </p>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
              />
            </div>

            <div className="space-y-2 relative">
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-5 py-4 pr-16 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-pink-400 transition-colors focus:outline-none"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <span className="text-lg">🙈</span>
                ) : (
                  <span className="text-lg">👁️</span>
                )}
              </button>
            </div>

            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-pink-400 hover:underline text-sm transition duration-200"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-pink-500 rounded-xl font-semibold text-white shadow-lg hover:from-blue-500 hover:to-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all transform hover:-translate-y-0.5"
            >
              Log in
            </button>

            <p className="text-center text-gray-400 text-sm mt-4">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="font-medium text-pink-400 hover:underline transition duration-200"
              >
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
