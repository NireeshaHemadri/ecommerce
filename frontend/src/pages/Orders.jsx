import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { Package, Calendar, DollarSign, ArrowRight } from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Page Title */}
      <h2 className="text-4xl font-extrabold mb-8 flex items-center gap-3 text-purple-700">
        <span className="p-3 rounded-full bg-gradient-to-r from-pink-400 to-amber-400 shadow-lg">
          <Package className="text-white w-7 h-7" />
        </span>
        My Orders
      </h2>

      {orders.length === 0 ? (
        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 p-10 text-center shadow-xl rounded-3xl border border-purple-200">
          <p className="text-teal-600 text-lg font-medium">No orders yet.</p>
          <Link
            to="/"
            className="mt-6 inline-block px-8 py-4 bg-gradient-to-r from-teal-500 via-purple-500 to-pink-500 hover:opacity-90 text-white rounded-2xl font-semibold shadow-lg transition-all duration-200 hover:scale-[1.05]"
          >
            Shop Now ✨
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((o) => (
            <div
              key={o._id}
              className="bg-gradient-to-br from-amber-50 via-purple-50 to-pink-50 shadow-md rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between hover:shadow-xl transition-all duration-200"
            >
              {/* Order Info */}
              <div className="space-y-3">
                <div className="font-bold text-lg flex items-center gap-2 text-purple-700">
                  <Package size={18} className="text-pink-500" /> Order #{o._id}
                </div>

                <div className="flex items-center gap-2 text-amber-700 font-medium">
                  <Calendar size={16} /> {new Date(o.createdAt).toLocaleString()}
                </div>

                <div className="flex items-center gap-2 font-semibold text-teal-700">
                  <DollarSign size={16} /> ${o.totalPrice?.toFixed(2)}
                </div>

                {/* Status Badge */}
                <div
                  className={`inline-block px-3 py-1 text-sm rounded-full font-medium shadow-sm ${
                    o.status === "Delivered"
                      ? "bg-teal-100 text-teal-700"
                      : o.status === "Processing"
                      ? "bg-pink-100 text-pink-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {o.status}
                </div>
              </div>

              {/* View Details Button */}
              <div className="mt-5 md:mt-0">
                <Link
                  to={`/orders/${o._id}`}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-teal-500 hover:opacity-90 text-white rounded-2xl font-semibold shadow-lg transition-transform duration-200 hover:scale-[1.05]"
                >
                  View Details <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
