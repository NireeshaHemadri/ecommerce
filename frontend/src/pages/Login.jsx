import React, { useContext, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Mail, Lock, LogIn, Chrome } from "lucide-react";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { email, password });
      login({ user: data.user, token: data.token });
      const redirect = location.state?.from?.pathname || "/";
      navigate(redirect);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const googleLogin = () => {
    window.location.href = `${
      import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"
    }/api/auth/google`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-teal-100 p-6">
      <div className="max-w-md w-full bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-purple-200">
        {/* Header */}
        <h2 className="text-4xl font-extrabold text-center mb-8 flex items-center justify-center gap-3 text-purple-700">
          <span className="p-3 rounded-full bg-gradient-to-r from-pink-400 to-teal-400 shadow-lg">
            <LogIn className="text-white w-7 h-7" />
          </span>
          Login
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-pink-400" size={18} />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full pl-10 p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-teal-300 focus:border-teal-400 transition"
              type="email"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-teal-400" size={18} />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type="password"
              className="w-full pl-10 p-3 border border-teal-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
              required
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm text-purple-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-pink-500"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-teal-600 hover:underline font-medium">
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button className="w-full p-3 bg-gradient-to-r from-purple-500 via-pink-500 to-teal-400 hover:opacity-90 text-white rounded-xl shadow-lg transition-transform duration-150 hover:scale-105 font-semibold">
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 text-center text-purple-400 text-sm relative">
          <span className="bg-white px-3 relative z-10">or</span>
          <div className="absolute left-0 top-1/2 w-full border-t border-pink-200 -z-0"></div>
        </div>

        {/* Google Login */}
        <button
          onClick={googleLogin}
          className="w-full flex items-center justify-center gap-2 p-3 border border-purple-200 rounded-xl hover:bg-pink-50 transition font-medium text-purple-700 shadow-sm"
        >
          <Chrome className="text-pink-500" /> Sign in with Google
        </button>

        {/* Signup link */}
        <p className="mt-6 text-center text-sm text-purple-700">
          Don’t have an account?{" "}
          <Link to="/register" className="text-pink-600 font-semibold hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
