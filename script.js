import React, { useState, useEffect, createContext, useContext } from "react";
import { Navigate } from "react-router-dom";

// Auth context
const AuthContext = createContext(null);

const fakeAuthApi = {
  users: [
    { id: 1, email: "user@example.com", password: "Password123!", role: "USER" },
    { id: 2, email: "admin@example.com", password: "AdminPass!23", role: "ADMIN" },
  ],
  login: ({ email, password }) => {
    const u = fakeAuthApi.users.find((x) => x.email === email && x.password === password);
    if (!u) return null;
    return { token: btoa(email + ":token"), user: { id: u.id, email: u.email, role: u.role } };
  },
  updatePassword: ({ email, oldPassword, newPassword }) => {
    const u = fakeAuthApi.users.find((x) => x.email === email && x.password === oldPassword);
    if (!u) return { success: false, message: "Current password incorrect" };
    u.password = newPassword;
    return { success: true };
  },
};

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const fromStorage = localStorage.getItem("mock_auth");
    return fromStorage ? JSON.parse(fromStorage) : null;
  });

  useEffect(() => {
    if (auth) localStorage.setItem("mock_auth", JSON.stringify(auth));
    else localStorage.removeItem("mock_auth");
  }, [auth]);

  const login = ({ email, password }) => {
    const res = fakeAuthApi.login({ email, password });
    if (!res) return { success: false, message: "Invalid credentials" };
    setAuth(res);
    return { success: true };
  };

  const logout = () => setAuth(null);

  const updatePassword = async ({ oldPassword, newPassword }) => {
    if (!auth) return { success: false, message: "Not authenticated" };
    const res = fakeAuthApi.updatePassword({ email: auth.user.email, oldPassword, newPassword });
    if (res.success) setAuth(null); // enforce logout after password change
    return res;
  };

  return <AuthContext.Provider value={{ auth, login, logout, updatePassword }}>{children}</AuthContext.Provider>;
}

// Protected route wrapper
export function RequireAuth({ children, role }) {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/login" replace />;
  if (role && auth.user.role !== role) return <div className="p-8">Access denied (wrong role)</div>;
  return children;
}
