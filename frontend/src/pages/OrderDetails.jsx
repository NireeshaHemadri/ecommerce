import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import { Package, Calendar, Truck, DollarSign, ArrowLeft } from "lucide-react";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  if (!order)
    return (
      <div className="text-center py-10 text-purple-500 font-medium animate-pulse">
        Loading order...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-extrabold flex items-center gap-3 text-purple-700">
          <span className="p-3 rounded-full bg-gradient-to-r from-pink-400 to-amber-400 shadow-lg">
            <Package className="text-white w-7 h-7" />
          </span>
          Order #{order._id}
        </h2>
        <Link
          to="/orders"
          className="flex items-center gap-2 text-teal-600 font-semibold hover:underline"
        >
          <ArrowLeft size={16} /> Back to Orders
        </Link>
      </div>

      {/* Order Details Card */}
      <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 shadow-xl rounded-3xl p-8 border border-purple-200">
        {/* Date & Status */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-amber-700 font-medium">
            <Calendar size={18} /> {new Date(order.createdAt).toLocaleString()}
          </div>
          <div
            className={`px-4 py-1.5 text-sm rounded-full font-semibold shadow-sm ${
              order.status === "Delivered"
                ? "bg-teal-100 text-teal-700"
                : order.status === "Processing"
                ? "bg-pink-100 text-pink-700"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {order.status}
          </div>
        </div>

        {/* Order Items */}
        <div className="mt-4">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-700">
            <Package size={18} className="text-pink-500" /> Items
          </h3>
          <div className="divide-y divide-purple-100">
            {order.orderItems.map((item) => (
              <div
                key={item.product}
                className="flex items-center gap-4 py-4 hover:bg-pink-50 rounded-lg transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-xl shadow-md"
                />
                <div className="flex-1">
                  <div className="font-semibold text-teal-700">{item.name}</div>
                  <div className="text-amber-700 font-medium">
                    {item.qty} × ${item.price.toFixed(2)}
                  </div>
                </div>
                <div className="font-bold text-pink-600">
                  ${(item.qty * item.price).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping & Total */}
        <div className="mt-8 border-t border-purple-200 pt-6 space-y-3">
          <div className="flex items-center gap-2 text-purple-700 font-medium">
            <Truck size={18} className="text-pink-500" />{" "}
            {order.shippingAddress?.address}, {order.shippingAddress?.city}
          </div>
          <div className="flex items-center gap-2 text-2xl font-extrabold text-teal-700">
            <DollarSign /> Total: ${order.totalPrice?.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
