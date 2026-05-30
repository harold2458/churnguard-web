import api from "./axios";

export const miscApi = {
  notifications: async () => {
    const response = await api.get("/notifications");
    return response.data.notifications ?? response.data;
  },
  markNotificationRead: async (id: string) => {
    const response = await api.patch(`/notifications/${id}/read`);
    return response.data;
  },
  search: async (q: string) => {
    const response = await api.get("/search", { params: { q } });
    return response.data;
  },
  reportsSummary: async () => {
    const response = await api.get("/reports/summary");
    return response.data;
  },
  exportReport: async (format: "pdf" | "excel") => {
    const response = await api.get("/reports/export", {
      params: { format },
      responseType: "blob",
    });
    return response.data;
  },
  historyGlobal: async () => {
    const response = await api.get("/history/global");
    return response.data;
  },
};
