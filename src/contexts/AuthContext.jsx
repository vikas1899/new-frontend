import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/client";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const tokens = localStorage.getItem("tokens");
      if (tokens) {
        const userData = await api.getProfile();
        setUser(userData);
      }
    } catch (error) {
      console.error("Failed to load user:", error);
      localStorage.removeItem("tokens");
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const data = await api.login(email, password);
    localStorage.setItem("tokens", JSON.stringify(data.tokens));
    setUser(data.teacher);
    return data;
  };

  const register = async (userData) => {
    const data = await api.register(userData);
    localStorage.setItem("tokens", JSON.stringify(data.tokens));
    setUser(data.teacher);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("tokens");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
