import { Navigate, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ToastProvider } from "../../components/Toast";

const linkClass = ({ isActive }) =>
  `block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
    isActive ? "bg-black text-white" : "text-gray-500 hover:bg-gray-100"
  }`;

export default function AdminLayout() {
  const { user, logout } = useAuth();

  if (!user || !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <ToastProvider>
    <div className="min-h-screen flex">
      <aside className="w-56 bg-gray-50 border-r border-gray-100 flex flex-col shrink-0 sticky top-0 h-screen">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold">Admin Panel</h2>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavLink to="/admin" className={linkClass} end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/orders" className={linkClass}>
            Orders
          </NavLink>
          <NavLink to="/admin/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/admin/users" className={linkClass}>
            Users
          </NavLink>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={logout}
            className="w-full text-sm text-gray-500 hover:text-black transition-colors text-left"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="px-8 py-6 border-b border-gray-100 bg-white">
          <h1 className="text-lg font-semibold text-gray-400">Admin Panel</h1>
        </div>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
    </ToastProvider>
  );
}
