import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

// ── Axios Instance ──────────────────────────────────────────
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ── Request Interceptor — attach JWT token ──────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("how_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor — handle 401 ───────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("how_token");
      localStorage.removeItem("how_user");
      // Optionally redirect to login
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth APIs ───────────────────────────────────────────────
export const loginUser = (credentials) =>
  api.post("/auth/login", credentials);

export const registerUser = (userData) =>
  api.post("/auth/register", userData);

export const logoutUser = () =>
  api.post("/auth/logout");

// ── Product APIs ────────────────────────────────────────────
export const getAllProducts = (params) =>
  api.get("/products", { params });

export const getProductById = (id) =>
  api.get(`/products/${id}`);

export const getProductsByCategory = (category, params) =>
  api.get(`/products/category/${category}`, { params });

export const searchProducts = (query) =>
  api.get("/products/search", { params: { q: query } });

export const getFeaturedProducts = () =>
  api.get("/products/featured");

export const getNewArrivals = () =>
  api.get("/products/new-arrivals");

// ── Category / Collection APIs ──────────────────────────────
export const getAllCategories = () =>
  api.get("/categories");

export const getCollections = () =>
  api.get("/collections");

// ── Cart APIs ───────────────────────────────────────────────
export const getCart = () =>
  api.get("/cart");

export const addToCart = (productId, quantity = 1) =>
  api.post("/cart", { productId, quantity });

export const updateCartItem = (itemId, quantity) =>
  api.put(`/cart/${itemId}`, { quantity });

export const removeFromCart = (itemId) =>
  api.delete(`/cart/${itemId}`);

export const clearCart = () =>
  api.delete("/cart");

// ── Wishlist APIs ───────────────────────────────────────────
export const getWishlist = () =>
  api.get("/wishlist");

export const addToWishlist = (productId) =>
  api.post("/wishlist", { productId });

export const removeFromWishlist = (productId) =>
  api.delete(`/wishlist/${productId}`);

// ── Order APIs ──────────────────────────────────────────────
export const placeOrder = (orderData) =>
  api.post("/orders", orderData);

export const getOrders = () =>
  api.get("/orders");

export const getOrderById = (id) =>
  api.get(`/orders/${id}`);

// ── User / Profile APIs ─────────────────────────────────────
export const getUserProfile = () =>
  api.get("/user/profile");

export const updateUserProfile = (data) =>
  api.put("/user/profile", data);

// ── Contact API ─────────────────────────────────────────────
export const sendContactMessage = (data) =>
  api.post("/contact", data);

// ── Newsletter API ──────────────────────────────────────────
export const subscribeNewsletter = (email) =>
  api.post("/newsletter", { email });

export default api;
