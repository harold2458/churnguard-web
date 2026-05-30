"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi, type UserProfile } from "@/lib/api/auth";

export const rolePermissions = {
  admin: ["*"],
  manager: ["dashboard", "clients", "alerts", "actions", "predictions", "reports"],
  commercial: ["clients", "alerts", "actions", "predictions"],
};

const roleRedirect: Record<string, string> = {
  admin: "/dashboard",
  manager: "/dashboard",
  commercial: "/clients",
};

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadUser = async () => {
      const cached = authApi.getUser();
      if (cached && mounted) setUser(cached);

      if (!authApi.getToken()) {
        setLoading(false);
        return;
      }

      try {
        const profile = await authApi.getProfile();
        authApi.saveUser(profile);
        if (mounted) setUser(profile);
      } catch {
        if (mounted) setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadUser();

    return () => {
      mounted = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    const session = await authApi.login({ email, password });
    authApi.saveSession(session);
    const profile = await authApi.getProfile();
    authApi.saveUser(profile);
    setUser(profile);
    const redirect = roleRedirect[profile.role] ?? "/dashboard";
    router.push(redirect);
  };

  const logout = () => {
    authApi.logout();
  };

  return {
    user,
    loading,
    isAuthenticated: Boolean(user || authApi.getToken()),
    login,
    logout,
  };
}