import { createContext, useState, useEffect, useCallback, useContext } from "react";
import {
  getCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeFromCart as apiRemoveFromCart,
  clearCart as apiClearCart,
} from "../services/api";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (item.price || item.product?.price || 0) * (item.quantity || 1),
    0
  );

  // Fetch cart from API when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      // Load from localStorage for guest users
      const saved = localStorage.getItem("how_cart");
      if (saved) setCartItems(JSON.parse(saved));
    }
  }, [isAuthenticated]);

  // Save to localStorage for guest users
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem("how_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await getCart();
      setCartItems(res.data?.items || res.data || []);
    } catch {
      // Silently fail — cart may not exist yet
    } finally {
      setLoading(false);
    }
  };

  const addItem = useCallback(
    async (product, quantity = 1) => {
      try {
        if (isAuthenticated) {
          await apiAddToCart(product.id, quantity);
          await fetchCart();
        } else {
          setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id || item.productId === product.id);
            if (existing) {
              return prev.map((item) =>
                (item.id === product.id || item.productId === product.id)
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              );
            }
            return [...prev, { ...product, quantity }];
          });
        }
        toast.success("Added to cart!");
      } catch {
        toast.error("Failed to add to cart.");
      }
    },
    [isAuthenticated]
  );

  const updateItem = useCallback(
    async (itemId, quantity) => {
      if (quantity < 1) return;
      try {
        if (isAuthenticated) {
          await apiUpdateCartItem(itemId, quantity);
          await fetchCart();
        } else {
          setCartItems((prev) =>
            prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
          );
        }
      } catch {
        toast.error("Failed to update cart.");
      }
    },
    [isAuthenticated]
  );

  const removeItem = useCallback(
    async (itemId) => {
      try {
        if (isAuthenticated) {
          await apiRemoveFromCart(itemId);
          await fetchCart();
        } else {
          setCartItems((prev) => prev.filter((item) => item.id !== itemId));
        }
        toast.success("Removed from cart.");
      } catch {
        toast.error("Failed to remove item.");
      }
    },
    [isAuthenticated]
  );

  const clearAllItems = useCallback(async () => {
    try {
      if (isAuthenticated) {
        await apiClearCart();
      }
      setCartItems([]);
      localStorage.removeItem("how_cart");
      toast.success("Cart cleared.");
    } catch {
      toast.error("Failed to clear cart.");
    }
  }, [isAuthenticated]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        loading,
        addItem,
        updateItem,
        removeItem,
        clearAllItems,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
