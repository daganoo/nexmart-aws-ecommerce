import { useState, useEffect, useRef } from "react";
import { getToken } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";

const API = "http://localhost:5000/api";

const emptyForm = { name: "", price: "", category: "", description: "", stock: "", image: "" };

export default function AdminProducts() {
  const { toast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const fileInputRef = useRef(null);

  function fetchProducts() {
    setLoading(true);
    fetch(`${API}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function startEdit(product) {
    setEditing(product._id);
    setShowAdd(false);
    setSelectedFile(null);
    setPreview(product.image || "");
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      stock: product.stock,
      image: product.image || "",
    });
  }

  function cancelEdit() {
    setEditing(null);
    setShowAdd(false);
    setSelectedFile(null);
    setPreview("");
    setForm(emptyForm);
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleDrop(e) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }

  function handleFileSelect(e) {
    const file = e.target.files[0];
    handleFile(file);
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreview(url);
  }

  function openFileDialog() {
    fileInputRef.current?.click();
  }

  async function handleSave() {
    const token = getToken();
    const body = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      stock: Number(form.stock),
      image: preview || form.image,
    };

    await fetch(`${API}/products/${editing}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    toast("Product updated");
    cancelEdit();
    fetchProducts();
  }

  async function handleCreate() {
    const token = getToken();
    const body = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      stock: Number(form.stock),
      image: preview || form.image,
    };

    await fetch(`${API}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    toast("Product created");
    setShowAdd(false);
    setForm(emptyForm);
    setSelectedFile(null);
    setPreview("");
    fetchProducts();
  }

  async function handleDelete(productId) {
    if (!window.confirm("Delete this product?")) return;
    const token = getToken();
    await fetch(`${API}/products/${productId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    toast("Product deleted");
    fetchProducts();
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-gray-100 animate-pulse h-12 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Products</h2>
        <button
          onClick={() => {
            setShowAdd(true);
            setEditing(null);
            setSelectedFile(null);
            setPreview("");
            setForm(emptyForm);
          }}
          className="px-5 py-2 text-sm font-medium rounded-full bg-black text-white hover:bg-gray-800 transition-colors"
        >
          Add Product
        </button>
      </div>

      {(showAdd || editing) && (
        <div className="rounded-2xl border border-gray-100 p-5 space-y-4">
          <h3 className="font-bold">
            {showAdd ? "New Product" : "Edit Product"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Price</label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Stock</label>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-400 mb-1">Image</label>
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={openFileDialog}
                className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-gray-300 transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ) : (
                  <p className="text-sm text-gray-400">
                    Drag image here or click to upload
                  </p>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Image upload to S3 coming in deployment phase
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={showAdd ? handleCreate : handleSave}
              className="px-5 py-2 text-sm font-medium rounded-full bg-black text-white hover:bg-gray-800 transition-colors"
            >
              {showAdd ? "Create" : "Save"}
            </button>
            <button
              onClick={cancelEdit}
              className="px-5 py-2 text-sm font-medium rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-400 text-left">
              <th className="px-5 py-3 font-medium">Image</th>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Stock</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map((product) => (
              <tr key={product._id}>
                <td className="px-5 py-3">
                  {product.image && (
                    <img
                      src={product.image}
                      alt=""
                      className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                    />
                  )}
                </td>
                <td className="px-5 py-3 font-medium">{product.name}</td>
                <td className="px-5 py-3 text-gray-500 capitalize">
                  {product.category}
                </td>
                <td className="px-5 py-3">${product.price?.toFixed(2)}</td>
                <td className="px-5 py-3">{product.stock}</td>
                <td className="px-5 py-3 flex gap-3">
                  <button
                    onClick={() => startEdit(product)}
                    className="text-xs font-medium text-gray-500 hover:text-black transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-6 text-center text-gray-400"
                >
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
