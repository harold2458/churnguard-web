import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { API_BASE_URL } from "./config";

type RetriableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const publicAuthPaths = [
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/reset-password",
];

api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (typeof window === "undefined" || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const originalRequest = error.config as RetriableRequest | undefined;
    const url = originalRequest?.url ?? "";
    const isPublicAuthPath = publicAuthPaths.some((path) => url.includes(path));
    const refreshToken = localStorage.getItem("refresh_token");

    if (
      originalRequest &&
      !originalRequest._retry &&
      refreshToken &&
      !isPublicAuthPath
    ) {
      originalRequest._retry = true;

      try {
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refresh_token: refreshToken,
        });
        const { access_token, refresh_token } = response.data;
        localStorage.setItem("access_token", access_token);
        document.cookie = `access_token=${access_token}; path=/; max-age=86400; SameSite=Lax`;

        if (refresh_token) {
          localStorage.setItem("refresh_token", refresh_token);
        }

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");
        document.cookie = "access_token=; path=/; max-age=0";
        window.location.href = "/login";
      }
    }

    if (!isPublicAuthPath) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      document.cookie = "access_token=; path=/; max-age=0";
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
