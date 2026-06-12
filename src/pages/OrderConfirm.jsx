import { useState, useEffect, useRef } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import { getToken } from "../context/AuthContext";

export default function OrderConfirm() {
  const location = useLocation();
  const order = location.state;
  const [orderId, setOrderId] = useState("");
  const saved = useRef(false);

  useEffect(() => {
    if (!order || saved.current) return;
    saved.current = true;

    const token = getToken();
    if (!token) return;

    fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        items: order.items.map((item) => ({
          product: item._id || item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
        shippingAddress: {
          street: order.shipping.address,
          city: order.shipping.city,
          country: order.shipping.state,
          zipCode: order.shipping.zip,
        },
        paymentMethod: "stripe",
        itemsPrice: order.subtotal,
        shippingPrice: 0,
        totalPrice: order.subtotal,
        isPaid: true,
        paidAt: new Date().toISOString(),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data._id) setOrderId(data._id.substring(0, 8));
      })
      .catch((err) => console.error("Failed to save order:", err));
  }, [order]);

  if (!order) {
    return <Navigate to="/" replace />;
  }

  const { items, subtotal, shipping } = order;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold mt-6">
        Order Confirmed!
      </h1>
      {orderId && (
        <p className="text-sm text-gray-400 mt-1">Order #{orderId}</p>
      )}
      <p className="text-gray-500 mt-2">
        Thank you for your purchase. We&apos;ll send a confirmation email
        shortly.
      </p>

      <div className="mt-8 rounded-2xl border border-gray-100 p-6 text-left">
        <h2 className="text-lg font-bold mb-4">Order Details</h2>

        <div className="space-y-2 text-sm text-gray-500 mb-4">
          <p>
            <span className="font-medium text-gray-700">Ship to:</span>{" "}
            {shipping.firstName} {shipping.lastName}
          </p>
          <p>
            {shipping.address}, {shipping.city}, {shipping.state}{" "}
            {shipping.zip}
          </p>
        </div>

        <div className="space-y-3 mb-4">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-gray-500">
                {item.name} &times; {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 pt-4 flex justify-between font-semibold">
          <span>Total Paid</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>

      <Link
        to="/shop"
        className="mt-8 inline-block px-8 py-3 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
