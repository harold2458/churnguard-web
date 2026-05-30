import api from "./axios";
import type { User, UserRole } from "@/types";
import { mapUser } from "./mappers";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  nom_complet: string;
  email: string;
  password: string;
  confirm_password: string;
  role: UserRole;
}

export interface AuthResponse {
  access_token: string;
  refresh_token?: string;
  token_type: string;
  user?: BackendUser;
}

export type UserProfile = User;

export interface BackendUser {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

const splitFullName = (nomComplet: string) => {
  const parts = nomComplet.trim().split(/\s+/).filter(Boolean);
  const prenom = parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0] ?? "";
  const nom = parts.length > 1 ? parts.at(-1) ?? "" : parts[0] ?? "";

  return { nom, prenom };
};

const saveSession = (response: AuthResponse) => {
  localStorage.setItem("access_token", response.access_token);
  document.cookie = `access_token=${response.access_token}; path=/; max-age=86400; SameSite=Lax`;
  if (response.refresh_token) {
    localStorage.setItem("refresh_token", response.refresh_token);
  }
};

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post("/auth/login", {
      email: credentials.email,
      password: credentials.password,
    });
    return response.data;
  },

  register: async (data: RegisterData): Promise<UserProfile> => {
    const { nom, prenom } = splitFullName(data.nom_complet);
    const response = await api.post("/auth/register", {
      nom,
      prenom,
      email: data.email,
      password: data.password,
      role: data.role,
    });
    return mapUser(response.data);
  },

  forgotPassword: async (email: string): Promise<void> => {
    await api.post("/auth/forgot-password", { email });
  },

  resetPassword: async (token: string, new_password: string): Promise<void> => {
    await api.post("/auth/reset-password", { token, new_password });
  },

  changePassword: async (
    old_password: string,
    new_password: string
  ): Promise<void> => {
    await api.post("/auth/change-password", { old_password, new_password });
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const refresh_token = localStorage.getItem("refresh_token");
    const response = await api.post("/auth/refresh", { refresh_token });
    saveSession(response.data);
    return response.data;
  },

  getProfile: async (): Promise<UserProfile> => {
    const response = await api.get("/auth/me");
    return mapUser(response.data);
  },

  saveSession,

  saveUser: (user: UserProfile): void => {
    localStorage.setItem("user", JSON.stringify(user));
  },

  getUser: (): UserProfile | null => {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  getToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("access_token");
  },

  isAuthenticated: (): boolean => {
    if (typeof window === "undefined") return false;
    return Boolean(localStorage.getItem("access_token"));
  },

  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    document.cookie = "access_token=; path=/; max-age=0";
    window.location.href = "/login";
  },
};
