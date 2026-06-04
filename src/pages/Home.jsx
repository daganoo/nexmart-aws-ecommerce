import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const categories = ["men", "women", "home", "electronics"];
const featuredIds = ["6a21a3d47b46d1245b953d63", "6a21a3d47b46d1245b953d66", "6a21a3d47b46d1245b953d69", "6a21a3d47b46d1245b953d6c"];

export default function Home() {
  const featured = products.filter((p) => featuredIds.includes(p.id));

  return (
    <div>
      <section className="relative bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Elevate Your Everyday
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Discover thoughtfully crafted essentials designed for the modern
              lifestyle. Premium quality, timeless design.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center px-8 py-3 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition-colors"
              >
                Shop All
              </Link>
              <Link
                to="/shop?category=men"
                className="inline-flex items-center px-8 py-3 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
              >
                Men
              </Link>
              <Link
                to="/shop?category=women"
                className="inline-flex items-center px-8 py-3 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
              >
                Women
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Featured Products
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Shop by Category
        </h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/shop?category=${cat}`}
              className="group relative bg-gray-100 rounded-2xl overflow-hidden aspect-square flex items-center justify-center"
            >
              <span className="text-lg font-semibold text-gray-700 group-hover:text-black transition-colors capitalize z-10">
                {cat}
              </span>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
