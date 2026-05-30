import type { Client, RiskLevel } from "@/types";
import api from "./axios";
import { mapClient } from "./mappers";

export interface ClientsResponse {
  clients: Client[];
  total: number;
  page: number;
  limit: number;
}

export type ClientCreate = Omit<Client, "_id" | "score_churn" | "niveau_risque" | "derniere_pred" | "created_at">;

export const clientsApi = {
  getAll: async (page = 1, limit = 10, params = {}): Promise<ClientsResponse> => {
    const skip = (page - 1) * limit;
    const response = await api.get("/clients", {
      params: { skip, limit, ...params },
    });
    const clients = (response.data.clients ?? response.data).map(mapClient);
    return { clients, total: response.data.total ?? clients.length, page, limit };
  },

  getById: async (id: string): Promise<Client> => {
    const response = await api.get(`/clients/${id}`);
    return mapClient(response.data);
  },

  create: async (data: ClientCreate): Promise<Client> => {
    const response = await api.post("/clients", data);
    return mapClient(response.data);
  },

  update: async (id: string, data: Partial<ClientCreate>): Promise<Client> => {
    const response = await api.patch(`/clients/${id}`, data);
    return mapClient(response.data);
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/clients/${id}`);
  },

  shap: async (id: string) => {
    const response = await api.get(`/clients/${id}/shap`);
    return response.data;
  },

  profile: async (id: string) => {
    const response = await api.get(`/clients/${id}/profile`);
    return response.data;
  },

  recommendations: async (id: string) => {
    const response = await api.get(`/clients/${id}/recommendations`);
    return response.data;
  },

  search: async (query: string): Promise<Client[]> => {
    const response = await api.get("/search", { params: { q: query } });
    return (response.data.clients ?? response.data).map(mapClient);
  },

  filterByRisk: async (niveau: RiskLevel): Promise<Client[]> => {
    const response = await api.get("/clients", { params: { niveau_risque: niveau } });
    return (response.data.clients ?? response.data).map(mapClient);
  },
};
