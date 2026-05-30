import type { Alert } from "@/types";
import api from "./axios";
import { mapAlert } from "./mappers";

export interface AlertsResponse {
  alerts: Alert[];
  total: number;
  non_lues: number;
}

export const alertsApi = {
  getAll: async (page = 1, limit = 10): Promise<AlertsResponse> => {
    const response = await api.get("/alerts", { params: { page, limit } });
    const alerts = (response.data.alerts ?? response.data).map(mapAlert);
    return {
      alerts,
      total: response.data.total ?? alerts.length,
      non_lues:
        response.data.non_lues ??
        alerts.filter((alert: Alert) => !alert.lue).length,
    };
  },

  summaryCounts: async () => {
    const response = await api.get("/alerts/summary/counts");
    return response.data;
  },

  getById: async (id: string): Promise<Alert> => {
    const response = await api.get(`/alerts/${id}`);
    return mapAlert(response.data);
  },

  markAsRead: async (id: string): Promise<Alert> => {
    const response = await api.patch(`/alerts/${id}/read`);
    return mapAlert(response.data);
  },

  markAsDone: async (id: string): Promise<Alert> => {
    const response = await api.patch(`/alerts/${id}/done`);
    return mapAlert(response.data);
  },
};
