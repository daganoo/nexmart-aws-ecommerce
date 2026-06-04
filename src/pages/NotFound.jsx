import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <p className="text-8xl font-bold text-gray-200">404</p>
      <h1 className="text-2xl font-bold mt-4">Page Not Found</h1>
      <p className="text-gray-500 mt-2 text-center">
        Sorry, the page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block px-8 py-3 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
