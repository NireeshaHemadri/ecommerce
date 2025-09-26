import React, { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { Star } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/products?limit=12");
        setProducts(data.products || data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-teal-50">
      {/* Hero Section */}
      <div className="text-center py-14 bg-gradient-to-r from-pink-500 via-purple-600 to-teal-500 text-white rounded-b-3xl shadow-xl relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute inset-0">
          <div className="w-72 h-72 bg-pink-400/30 rounded-full blur-3xl absolute -top-10 -left-10"></div>
          <div className="w-80 h-80 bg-teal-400/30 rounded-full blur-3xl absolute bottom-0 right-0"></div>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 relative z-10 flex items-center justify-center gap-3">
          <span className="p-3 rounded-full bg-white/20 backdrop-blur-md shadow-md">
            <Star className="text-purple-200 w-8 h-8" />
          </span>
          Featured Products
        </h1>
        <p className="text-lg md:text-xl opacity-95 relative z-10">
          Discover our top picks and best-selling items!
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-6xl mx-auto p-6">
        {products.length === 0 ? (
          <p className="text-center text-purple-600 text-lg mt-10 animate-pulse">
            Loading products...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((p) => (
              <div
                key={p._id}
                className="transform transition-all duration-300 hover:scale-105 hover:rotate-1 hover:shadow-2xl rounded-2xl"
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
