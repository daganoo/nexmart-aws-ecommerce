import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getToken, useAuth } from "../context/AuthContext";

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    const token = getToken();
    fetch("http://localhost:5000/api/orders/myorders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then((data) => setOrders(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-bold">Sign in to view orders</h2>
        <Link
          to="/login"
          className="mt-4 inline-block text-sm font-medium text-gray-500 hover:text-black underline"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        My Orders
      </h1>

      <div className="mt-8 space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-gray-100 animate-pulse h-28"
            />
          ))
        ) : error ? (
          <div className="text-center py-10">
            <p className="text-gray-400">Failed to load orders</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500 text-lg">No orders yet</p>
            <Link
              to="/shop"
              className="mt-3 inline-block text-sm font-medium text-gray-500 hover:text-black underline"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          orders.map((order) => {
            const date = new Date(order.createdAt).toLocaleDateString(
              "en-US",
              { month: "short", day: "numeric", year: "numeric" }
            );
            const itemNames = order.items
              .map((item) => `${item.name} x${item.quantity}`)
              .join(", ");

            return (
              <div
                key={order._id}
                className="rounded-2xl border border-gray-100 p-5"
              >
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 font-mono">
                      #{order._id.substring(0, 8)}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{date}</p>
                    <p className="text-sm text-gray-500 mt-2 truncate">
                      {itemNames}
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <p className="text-sm font-semibold">
                      ${order.totalPrice?.toFixed(2) || order.itemsPrice?.toFixed(2)}
                    </p>
                    <span
                      className={`inline-block mt-2 text-xs font-medium px-2.5 py-1 rounded-full ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
