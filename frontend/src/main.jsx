import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Brighter, vibrant gradient background for the entire app */}
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-orange-200 to-yellow-200 p-4 transition-all duration-500">
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            {/* Floating card effect with vibrant border accent */}
            <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-3xl overflow-hidden border-4 border-pink-400">
              <App />
            </div>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </div>
  </React.StrictMode>
);
