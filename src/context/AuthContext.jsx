import React, { createContext, useEffect, useState } from "react";
import * as authService from "../services/authService";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (token && !user) {
      // no user details endpoint provided; keep token and role in localStorage
      const raw = localStorage.getItem("user");
      if (raw) setUser(JSON.parse(raw));
    }
  }, [token]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const res = await authService.login(credentials);
      const { token: tkn, role, username } = res;
      localStorage.setItem("token", tkn);
      const u = { username: username || credentials.email, role: role ? role.toLowerCase() : "" };
      localStorage.setItem("user", JSON.stringify(u));
      setToken(tkn);
      setUser(u);
      setLoading(false);
      return u;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      await authService.register(payload);
      setLoading(false);
      return true;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, register }}
    >
      {children}
    </AuthContext.Provider>
  );
};
