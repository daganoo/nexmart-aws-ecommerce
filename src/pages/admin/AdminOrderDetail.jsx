import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getToken } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";

const API = "http://localhost:5000/api";

export default function AdminOrderDetail() {
  const { toast } = useToast();
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  function fetchOrder() {
    const token = getToken();
    setLoading(true);
    fetch(`${API}/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setOrder(data))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchOrder();
  }, [id]);

  async function markDelivered() {
    const token = getToken();
    await fetch(`${API}/orders/${id}/deliver`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    toast("Order marked as delivered");
    fetchOrder();
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-32 bg-gray-100 animate-pulse rounded" />
        <div className="h-48 bg-gray-100 animate-pulse rounded-2xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-400">Order not found</p>
        <Link
          to="/admin/orders"
          className="text-sm text-gray-500 hover:text-black underline mt-2 inline-block"
        >
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/admin/orders"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          &larr; Back to Orders
        </Link>
      </div>

      <div>
        <h2 className="text-2xl font-bold">
          Order #{order._id.substring(0, 8)}
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          {new Date(order.createdAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="flex gap-3">
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full ${
            order.isPaid
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {order.isPaid ? "Paid" : "Pending"}
        </span>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full ${
            order.isDelivered
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {order.isDelivered ? "Delivered" : "Pending"}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-100 p-5 space-y-3">
          <h3 className="font-bold text-sm">Customer</h3>
          <p className="text-sm text-gray-600">{order.user?.name || "N/A"}</p>
          <p className="text-sm text-gray-400">{order.user?.email || "N/A"}</p>
        </div>

        <div className="rounded-2xl border border-gray-100 p-5 space-y-1">
          <h3 className="font-bold text-sm">Shipping Address</h3>
          <p className="text-sm text-gray-600">
            {order.shippingAddress?.street || "N/A"}
          </p>
          <p className="text-sm text-gray-400">
            {order.shippingAddress?.city}
            {order.shippingAddress?.country
              ? `, ${order.shippingAddress.country}`
              : ""}{" "}
            {order.shippingAddress?.zipCode}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-400 text-left">
              <th className="px-5 py-3 font-medium">Item</th>
              <th className="px-5 py-3 font-medium text-center">Qty</th>
              <th className="px-5 py-3 font-medium text-right">Price</th>
              <th className="px-5 py-3 font-medium text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {order.items.map((item, i) => (
              <tr key={i}>
                <td className="px-5 py-3 flex items-center gap-3">
                  {item.image && (
                    <img
                      src={item.image}
                      alt=""
                      className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                    />
                  )}
                  <span className="font-medium">{item.name}</span>
                </td>
                <td className="px-5 py-3 text-center text-gray-500">
                  {item.quantity}
                </td>
                <td className="px-5 py-3 text-right text-gray-500">
                  ${item.price?.toFixed(2)}
                </td>
                <td className="px-5 py-3 text-right font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl border border-gray-100 p-5 space-y-2">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Items Total</span>
          <span>${order.itemsPrice?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>Shipping</span>
          <span>
            {order.shippingPrice === 0 ? "Free" : `$${order.shippingPrice?.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between font-bold border-t border-gray-100 pt-2">
          <span>Total Paid</span>
          <span>${order.totalPrice?.toFixed(2)}</span>
        </div>
      </div>

      {!order.isDelivered && (
        <button
          onClick={markDelivered}
          className="px-6 py-3 text-sm font-medium rounded-full bg-black text-white hover:bg-gray-800 transition-colors"
        >
          Mark as Delivered
        </button>
      )}
    </div>
  );
}
