import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";
import { ShoppingCart, Package, DollarSign } from "lucide-react";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        if (!cancelled) setProduct(data);
      } catch (err) {
        console.error(err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!product)
    return (
      <div className="text-center py-10 text-purple-400 font-semibold animate-pulse">
        Loading product...
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Product Image */}
      <div className="relative group bg-gradient-to-br from-purple-100 via-pink-100 to-amber-100 shadow-2xl rounded-3xl overflow-hidden">
        <img
          src={product.images?.[0] || "/placeholder.png"}
          className="w-full h-[28rem] object-cover transition-transform duration-500 group-hover:scale-105"
          alt={product.name}
        />
        <div className="absolute bottom-3 right-3 bg-white/70 backdrop-blur-md px-3 py-1 rounded-xl text-sm font-semibold text-purple-600 shadow">
          New Arrival ✨
        </div>
      </div>

      {/* Product Details */}
      <div className="bg-gradient-to-br from-amber-50 via-purple-50 to-pink-50 p-8 shadow-xl rounded-3xl flex flex-col justify-between border border-purple-200">
        <div>
          <h2 className="text-4xl font-extrabold flex items-center gap-3 text-purple-700">
            <Package className="text-pink-500 w-8 h-8" /> {product.name}
          </h2>

          <div className="mt-3 flex items-center gap-2 text-3xl font-bold text-amber-600">
            <DollarSign className="w-6 h-6" /> {(product.price || 0).toFixed(2)}
          </div>

          <p className="mt-5 text-teal-700 leading-relaxed text-lg">
            {product.description}
          </p>

          {/* Quantity Selector */}
          <div className="mt-8 flex items-center gap-4">
            <label className="font-semibold text-purple-600">Qty</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="w-24 p-3 border-2 border-pink-300 rounded-xl text-center font-semibold text-pink-700 bg-white/70 shadow focus:ring-2 focus:ring-pink-400 outline-none"
            />
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product, qty)}
          className="mt-8 flex items-center justify-center gap-3 px-8 py-4 
          bg-gradient-to-r from-teal-500 via-purple-500 to-pink-500 
          hover:opacity-90 text-white rounded-2xl font-bold text-lg 
          shadow-lg transition-all duration-200 hover:scale-[1.05]"
        >
          <ShoppingCart className="w-6 h-6" /> Add to Cart
        </button>
      </div>
    </div>
  );
}
