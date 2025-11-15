// src/context/AuthContext.js
import axios from "axios";
import { createContext, useState, useEffect } from "react";
import { Platform } from "react-native";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Use correct baseURL for RN
  const API = axios.create({
    baseURL:
      Platform.OS === "android"
        ? "http://10.0.2.2:5000/api" // Android emulator
        : "http://localhost:5000/api", // iOS emulator / web
    withCredentials: true,
  });

  // Check session on app start
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await API.get("/auth/me");
        if (res.data.success) {
          setUser(res.data.user);
          setIsAuthenticated(true);
        }
      } catch {
        setUser(null);
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  // Register user
  const register = async (userData) => {
    try {
      setLoading(true);
      console.log("🔄 Registering user:", userData);

      const res = await API.post("/auth/register", userData);
      console.log("✅ Register response:", res.data);

      if (res.data.success) {
        setUser(res.data.user);
        setIsAuthenticated(true);
      }

      return res.data;
    } catch (err) {
      console.error("❌ Register error:", err.response?.data || err.message);
      return {
        success: false,
        message: err.response?.data?.message || "Network error",
      };
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await API.post("/auth/login", { email, password });
      if (res.data.success) {
        setUser(res.data.user);
        setIsAuthenticated(true);
      }
      return res.data;
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Network error" };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
