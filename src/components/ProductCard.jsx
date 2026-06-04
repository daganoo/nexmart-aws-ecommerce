import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const productId = product._id || product.id;

  return (
    <div className="group">
      <Link to={`/product/${productId}`} className="block overflow-hidden rounded-2xl bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>

      <div className="mt-4">
        <Link
          to={`/product/${productId}`}
          className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
        >
          {product.name}
        </Link>
        <p className="text-sm text-gray-500 mt-1">${product.price.toFixed(2)}</p>

        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full py-2.5 text-sm font-medium rounded-full bg-black text-white hover:bg-gray-800 transition-colors cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
