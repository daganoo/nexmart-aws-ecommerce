import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useAuth, getToken } from "./AuthContext";

const API_BASE = "http://localhost:5000/api";
const CART_KEY = "nexmart_cart";

const CartContext = createContext();

function loadLocalCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLocalCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const mounted = useRef(false);

  async function fetchCart() {
    const token = getToken();
    if (!token) return;
    const res = await fetch(`${API_BASE}/cart`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch cart");
    const data = await res.json();
    const normalized = data.items.map((item) => ({
      id: item.product._id,
      name: item.product.name,
      price: item.product.price,
      image: item.product.image,
      quantity: item.quantity,
    }));
    return normalized;
  }

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      if (user) {
        fetchCart()
          .then((cart) => setItems(cart))
          .catch(() => setItems([]));
      } else {
        setItems(loadLocalCart());
      }
      return;
    }

    if (user) {
      fetchCart()
        .then((cart) => setItems(cart))
        .catch(() =>
          setItems((prev) => {
            saveLocalCart(prev);
            return prev;
          })
        );
    } else {
      setItems([]);
      localStorage.removeItem(CART_KEY);
    }
  }, [user]);

  const addToCart = useCallback(
    async (product, quantity = 1) => {
      if (user) {
        const productId = product._id || product.id;
        const token = getToken();
        await fetch(`${API_BASE}/cart`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ product: productId, quantity }),
        });
        const cart = await fetchCart();
        setItems(cart);
      } else {
        setItems((prev) => {
          const existing = prev.find((item) => item.id === product.id);
          let next;
          if (existing) {
            next = prev.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            next = [...prev, { ...product, quantity }];
          }
          saveLocalCart(next);
          return next;
        });
      }
    },
    [user]
  );

  const removeFromCart = useCallback(
    async (productId) => {
      if (user) {
        const token = getToken();
        await fetch(`${API_BASE}/cart/${productId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        const cart = await fetchCart();
        setItems(cart);
      } else {
        setItems((prev) => {
          const next = prev.filter((item) => item.id !== productId);
          saveLocalCart(next);
          return next;
        });
      }
    },
    [user]
  );

  const updateQuantity = useCallback(
    async (productId, quantity) => {
      if (quantity < 1) return;
      if (user) {
        const token = getToken();
        await fetch(`${API_BASE}/cart/${productId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ quantity }),
        });
        const cart = await fetchCart();
        setItems(cart);
      } else {
        setItems((prev) => {
          const next = prev.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          );
          saveLocalCart(next);
          return next;
        });
      }
    },
    [user]
  );

  const clearCart = useCallback(async () => {
    if (user) {
      const token = getToken();
      await fetch(`${API_BASE}/cart`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    setItems([]);
    localStorage.removeItem(CART_KEY);
  }, [user]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
