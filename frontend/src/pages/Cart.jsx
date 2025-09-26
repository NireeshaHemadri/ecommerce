import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

export default function Cart() {
  const { cart, updateQty, removeItem, toast } = useContext(CartContext);
  const navigate = useNavigate();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-50 via-indigo-50 to-cyan-50 p-6 relative">

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 bg-green-100 text-green-800 px-6 py-3 rounded-2xl shadow-xl z-50 animate-fade-in-out border-l-4 border-green-500 font-semibold">
          {toast}
        </div>
      )}

      {/* Title */}
      <h2 className="text-3xl font-extrabold flex items-center gap-3 mb-8 justify-center">
        <ShoppingCart className="text-fuchsia-600 w-8 h-8" /> 
        <span className="text-indigo-700">Your Cart</span>
      </h2>

      {cart.length === 0 ? (
        <div className="bg-white p-10 shadow-2xl rounded-3xl text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute w-40 h-40 bg-fuchsia-200/40 rounded-full blur-3xl -top-10 -left-10"></div>
          <div className="absolute w-48 h-48 bg-cyan-200/40 rounded-full blur-3xl bottom-0 right-0"></div>

          <p className="text-indigo-500 text-lg relative z-10">Your cart is empty.</p>
          <Link
            to="/"
            className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-cyan-500 hover:from-fuchsia-600 hover:to-cyan-600 text-white rounded-xl shadow-md transition-transform duration-200 hover:scale-105 relative z-10"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-5">
            {cart.map((item) => (
              <div
                key={item.product}
                className="flex items-center gap-5 bg-white shadow-lg rounded-2xl p-5 transition hover:shadow-xl hover:scale-[1.01]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl border border-indigo-100"
                />
                <div className="flex-1">
                  <div className="font-bold text-lg text-indigo-700">{item.name}</div>
                  <div className="text-fuchsia-600 font-medium">${item.price.toFixed(2)}</div>

                  {/* Quantity Controls */}
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQty(item.product, Math.max(1, item.qty - 1))
                      }
                      className="p-2 rounded-full bg-cyan-100 hover:bg-cyan-200 transition"
                    >
                      <Minus size={16} className="text-cyan-700" />
                    </button>
                    <span className="px-4 font-semibold text-indigo-700">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.product, item.qty + 1)}
                      className="p-2 rounded-full bg-cyan-100 hover:bg-cyan-200 transition"
                    >
                      <Plus size={16} className="text-cyan-700" />
                    </button>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeItem(item.product)}
                  className="text-fuchsia-600 hover:text-fuchsia-800 transition"
                  title="Remove from cart"
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>

          {/* Subtotal + Checkout */}
          <div className="mt-8 bg-white shadow-xl rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between">
            <div className="text-xl font-extrabold text-indigo-700">
              Subtotal:{" "}
              <span className="text-fuchsia-600">${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:from-indigo-600 hover:to-fuchsia-600 text-white rounded-xl shadow-md transition-transform duration-200 hover:scale-105"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
