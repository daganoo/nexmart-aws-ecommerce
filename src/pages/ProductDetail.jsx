import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import localProducts from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setProduct(data);
      })
      .catch(() => {
        if (!cancelled) {
          const local = localProducts.find((p) => p.id === id);
          setProduct(local || null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="rounded-2xl bg-gray-100 animate-pulse aspect-square" />
          <div className="space-y-4">
            <div className="h-4 w-16 bg-gray-100 animate-pulse rounded" />
            <div className="h-8 w-3/4 bg-gray-100 animate-pulse rounded" />
            <div className="h-6 w-20 bg-gray-100 animate-pulse rounded" />
            <div className="h-20 w-full bg-gray-100 animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link
          to="/shop"
          className="mt-4 inline-block text-sm font-medium text-gray-500 hover:text-black underline"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6">
        <Link
          to="/shop"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          &larr; Back to Shop
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            {product.category}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold mt-4">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-500 leading-relaxed mt-6">
            {product.description}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-gray-200 rounded-full">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                &minus;
              </button>
              <span className="w-12 text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 sm:flex-none px-8 py-3 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-colors cursor-pointer"
            >
              Add to Cart &mdash; ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
