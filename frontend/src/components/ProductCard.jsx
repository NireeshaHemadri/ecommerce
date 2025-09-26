import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product._id}`}
      className="relative block rounded-3xl overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-[1deg]"
    >
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-white to-green-200 opacity-25 pointer-events-none rounded-3xl"></div>

      {/* Product image */}
      <img
        src={product.images?.[0] || '/placeholder.png'}
        alt={product.name}
        className="w-full h-56 object-cover rounded-t-3xl border-2 border-white shadow-md"
      />

      {/* Product info */}
      <div className="p-4 bg-white relative z-10 rounded-b-3xl">
        <h3 className="font-extrabold text-lg text-pink-700 mb-1">
          {product.name}
        </h3>
        <div className="text-green-600 font-semibold text-md">
          ${(product.price || 0).toFixed(2)}
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute top-3 right-3 bg-white text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-md">
        New
      </div>
      <div className="absolute top-3 left-3 bg-pink-300 text-pink-800 text-xs font-bold px-3 py-1 rounded-full shadow-md">
        Hot
      </div>

      {/* Glowing shadow decoration */}
      <div className="absolute -bottom-6 left-1/2 w-32 h-32 bg-gradient-to-tr from-green-200 via-white to-pink-200 rounded-full opacity-20 -translate-x-1/2"></div>
    </Link>
  );
}
