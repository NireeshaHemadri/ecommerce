import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import {
  ShoppingCart,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Store,
  LayoutDashboard,
} from "lucide-react";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-emerald-400 shadow-2xl sticky top-0 z-50 border-b-4 border-yellow-300">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-extrabold text-white hover:text-yellow-200 transition-all duration-300 transform hover:scale-110"
        >
          <Store className="w-7 h-7 text-pink-200 animate-pulse" /> MyStore
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 font-semibold">
          <Link
            to="/products"
            className="text-yellow-100 hover:text-pink-300 transition-transform duration-300 hover:scale-105"
          >
            Products
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1 text-white hover:text-yellow-200 transition-transform duration-300 hover:scale-105"
          >
            <ShoppingCart className="w-5 h-5 text-cyan-100" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs px-2 py-0.5 rounded-full shadow-lg animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth / Profile */}
          {user ? (
            <div className="flex items-center gap-4">
              <Link
                to="/profile"
                className="flex items-center gap-1 text-cyan-100 hover:text-pink-200 transition-transform duration-300 hover:scale-105"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{user.name}</span>
              </Link>

              {user.isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1 text-yellow-200 hover:text-cyan-200 transition-transform duration-300 hover:scale-105 text-sm"
                >
                  <LayoutDashboard className="w-4 h-4" /> Admin
                </Link>
              )}

              <button
                onClick={logout}
                className="flex items-center gap-1 text-red-400 hover:text-red-600 transition-transform duration-300 hover:scale-105"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="flex items-center gap-1 text-cyan-100 hover:text-pink-300 transition-transform duration-300 hover:scale-105"
              >
                <LogIn className="w-4 h-4" /> Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1 text-yellow-100 hover:text-pink-300 transition-transform duration-300 hover:scale-105"
              >
                <UserPlus className="w-4 h-4" /> Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
