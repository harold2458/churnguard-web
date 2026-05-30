import type { User, UserRole } from "@/types";
import api from "./axios";
import { mapUser } from "./mappers";

export const adminApi = {
  users: async (): Promise<User[]> => {
    const response = await api.get("/admin/users");
    return (response.data.users ?? response.data).map(mapUser);
  },
  updateUser: async (id: string, data: Partial<User>) => {
    const response = await api.patch(`/admin/users/${id}`, data);
    return response.data;
  },
  updateRole: async (id: string, role: UserRole) => {
    const response = await api.patch(`/admin/users/${id}/role`, { role });
    return response.data;
  },
  invite: async (email: string, role: UserRole) => {
    const response = await api.post("/admin/users/invite", { email, role });
    return response.data;
  },
  modelMetrics: async () => {
    const response = await api.get("/admin/model/metrics");
    return response.data;
  },
  retrainModel: async () => {
    const response = await api.post("/admin/model/retrain");
    return response.data;
  },
  settings: async () => {
    const response = await api.get("/admin/settings");
    return response.data;
  },
};
