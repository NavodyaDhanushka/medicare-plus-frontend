"use client";

// Auth context: keeps the logged-in user in React state and persists the
// JWT in localStorage. Wraps the whole app via the root layout.

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { api, clearToken, getToken, setToken } from "./api";
import type { AuthResponse, Role, User } from "./types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On first load, if a token exists, fetch the current user.
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get<User>("/api/auth/me")
      .then(setUser)
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    // The backend's login uses OAuth2 form fields (username + password).
    const res = await api.postForm<AuthResponse>("/api/auth/login", {
      username: email,
      password,
    });
    setToken(res.access_token);
    setUser(res.user);
    return res.user;
  }

  async function register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) {
    const res = await api.post<AuthResponse>(
      "/api/auth/register",
      { ...data, role: "patient" as Role },
      false
    );
    setToken(res.access_token);
    setUser(res.user);
    return res.user;
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
