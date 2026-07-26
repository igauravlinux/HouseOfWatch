import { createContext, useState, useEffect, useCallback, useContext } from "react";
import {
  getWishlist,
  addToWishlist as apiAddToWishlist,
  removeFromWishlist as apiRemoveFromWishlist,
} from "../services/api";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const wishlistCount = wishlistItems.length;

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      const saved = localStorage.getItem("how_wishlist");
      if (saved) setWishlistItems(JSON.parse(saved));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem("how_wishlist", JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await getWishlist();
      setWishlistItems(res.data?.items || res.data || []);
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  };

  const isInWishlist = useCallback(
    (productId) =>
      wishlistItems.some(
        (item) => item.id === productId || item.productId === productId
      ),
    [wishlistItems]
  );

  const addItem = useCallback(
    async (product) => {
      try {
        if (isAuthenticated) {
          await apiAddToWishlist(product.id);
          await fetchWishlist();
        } else {
          setWishlistItems((prev) => {
            if (prev.some((i) => i.id === product.id)) return prev;
            return [...prev, product];
          });
        }
        toast.success("Added to wishlist!");
      } catch {
        toast.error("Failed to add to wishlist.");
      }
    },
    [isAuthenticated]
  );

  const removeItem = useCallback(
    async (productId) => {
      try {
        if (isAuthenticated) {
          await apiRemoveFromWishlist(productId);
          await fetchWishlist();
        } else {
          setWishlistItems((prev) => prev.filter((i) => i.id !== productId));
        }
        toast.success("Removed from wishlist.");
      } catch {
        toast.error("Failed to remove from wishlist.");
      }
    },
    [isAuthenticated]
  );

  const toggleItem = useCallback(
    async (product) => {
      if (isInWishlist(product.id)) {
        await removeItem(product.id);
      } else {
        await addItem(product);
      }
    },
    [isInWishlist, addItem, removeItem]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount,
        loading,
        isInWishlist,
        addItem,
        removeItem,
        toggleItem,
        fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
