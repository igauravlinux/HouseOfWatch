import { createContext, useState, useEffect, useCallback } from "react";
import {
  loginUser as apiLogin,
  registerUser as apiRegister,
  logoutUser as apiLogout,
  getUserProfile,
} from "../services/api";
import toast from "react-hot-toast";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("how_token"));
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!token && !!user;

  // Load user on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      const savedToken = localStorage.getItem("how_token");
      const savedUser = localStorage.getItem("how_user");

      if (savedToken && savedUser) {
        try {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
          // Optionally verify token by fetching profile
          // const res = await getUserProfile();
          // setUser(res.data);
        } catch {
          localStorage.removeItem("how_token");
          localStorage.removeItem("how_user");
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = useCallback(async (credentials) => {
    try {
      const res = await apiLogin(credentials);
      const { token: newToken, user: userData } = res.data;
      localStorage.setItem("how_token", newToken);
      localStorage.setItem("how_user", JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
      toast.success("Welcome back!");
      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || "Login failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    }
  }, []);

  const register = useCallback(async (userData) => {
    try {
      const res = await apiRegister(userData);
      const { token: newToken, user: newUser } = res.data;
      localStorage.setItem("how_token", newToken);
      localStorage.setItem("how_user", JSON.stringify(newUser));
      setToken(newToken);
      setUser(newUser);
      toast.success("Account created successfully!");
      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || "Registration failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiLogout();
    } catch {
      // ignore error on logout
    } finally {
      localStorage.removeItem("how_token");
      localStorage.removeItem("how_user");
      setToken(null);
      setUser(null);
      toast.success("Logged out successfully.");
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
