import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3">NexMart</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Premium essentials for the modern lifestyle. Curated with care,
              delivered with intention.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/shop?category=men"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Men
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=women"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Women
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=home"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=electronics"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Electronics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Account
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/login"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-sm text-gray-500 hover:text-black transition-colors"
                >
                  Cart
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8">
          <p className="text-sm text-gray-400 text-center">
            &copy; {new Date().getFullYear()} NexMart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
