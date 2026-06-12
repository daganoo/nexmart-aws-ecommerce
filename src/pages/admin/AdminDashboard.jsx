import { useState, useEffect } from "react";
import { getToken } from "../../context/AuthContext";
import {
  AreaChart,
  BarChart,
  Bar,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API = "http://localhost:5000/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    Promise.all([
      fetch(`${API}/orders`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`${API}/products`),
    ])
      .then(async ([ordersRes, productsRes]) => {
        const orders = await ordersRes.json();
        const products = await productsRes.json();

        const totalRevenue = orders.reduce(
          (sum, o) => sum + (o.totalPrice || 0),
          0
        );
        const paidOrders = orders.filter((o) => o.isPaid).length;

        setStats({
          totalRevenue,
          totalOrders: orders.length,
          totalProducts: products.length,
          paidOrders,
        });
        setAllOrders(orders);
        setRecentOrders(orders.slice(0, 5));
      })
      .finally(() => setLoading(false));
  }, []);

  const revenueData = (() => {
    const map = {};
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      map[key] = 0;
    }
    allOrders.forEach((o) => {
      const key = new Date(o.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      if (map[key] !== undefined) {
        map[key] += o.totalPrice || 0;
      }
    });
    return Object.entries(map).map(([date, revenue]) => ({
      date,
      revenue: Math.round(revenue * 100) / 100,
    }));
  })();

  const ordersData = (() => {
    const map = {};
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      map[key] = 0;
    }
    allOrders.forEach((o) => {
      const key = new Date(o.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      if (map[key] !== undefined) {
        map[key] += 1;
      }
    });
    return Object.entries(map).map(([date, orders]) => ({
      date,
      orders,
    }));
  })();

  const topProducts = (() => {
    const map = {};
    allOrders.forEach((order) => {
      order.items.forEach((item) => {
        map[item.name] = (map[item.name] || 0) + item.quantity;
      });
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, sold]) => ({ name, sold }));
  })();

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-24" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-400">Total Revenue</p>
          <p className="text-2xl font-bold mt-1">
            ${stats.totalRevenue.toFixed(2)}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-400">Total Orders</p>
          <p className="text-2xl font-bold mt-1">{stats.totalOrders}</p>
        </div>
        <div className="rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-400">Total Products</p>
          <p className="text-2xl font-bold mt-1">{stats.totalProducts}</p>
        </div>
        <div className="rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-400">Paid Orders</p>
          <p className="text-2xl font-bold mt-1">{stats.paidOrders}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-100 p-5">
          <h3 className="text-sm font-bold mb-4">Revenue Last Month</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#000"
                fill="#f3f4f6"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-gray-100 p-5">
          <h3 className="text-sm font-bold mb-4">Orders Last Month</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ordersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip />
              <Bar dataKey="orders" fill="#000" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 p-5">
        <h3 className="text-sm font-bold mb-4">Top Selling Products</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={topProducts} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
            <XAxis
              type="number"
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              width={140}
            />
            <Tooltip />
            <Bar
              dataKey="sold"
              fill="#000"
              radius={6}
              barSize={8}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h3 className="text-lg font-bold mb-4">Recent Orders</h3>
        <div className="rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-left">
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((order) => (
                <tr key={order._id}>
                  <td className="px-5 py-3 font-mono text-xs">
                    #{order._id.substring(0, 8)}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3 font-medium">
                    ${order.totalPrice?.toFixed(2)}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-6 text-center text-gray-400">
                    No orders yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
