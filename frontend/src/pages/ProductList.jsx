import React, { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { PackageSearch, Loader2 } from "lucide-react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    let canceled = false;
    (async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/products?page=${page}&limit=12`);
        if (canceled) return;

        if (data.products?.length === 0) {
          setHasMore(false);
          return;
        }

        setProducts((prev) =>
          page === 1 ? data.products : [...prev, ...data.products]
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      canceled = true;
    };
  }, [page]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Title */}
      <h2 className="text-4xl font-extrabold mb-8 flex items-center gap-3 text-purple-700">
        <span className="p-3 rounded-full bg-gradient-to-r from-pink-400 to-amber-400 shadow-lg">
          <PackageSearch className="text-white w-7 h-7" />
        </span>
        All Products
      </h2>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-10 flex justify-center">
        {hasMore ? (
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={loading}
            className="flex items-center gap-2 px-8 py-4 
              bg-gradient-to-r from-teal-500 via-purple-500 to-pink-500 
              hover:opacity-90 text-white rounded-2xl font-semibold shadow-lg 
              transition-all duration-200 hover:scale-[1.05] disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : null}
            {loading ? "Loading..." : "Load More"}
          </button>
        ) : (
          <p className="text-pink-600 text-lg font-medium mt-4">
            ✨ You’ve reached the end. No more products to load!
          </p>
        )}
      </div>
    </div>
  );
}
