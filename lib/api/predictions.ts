import type { Prediction } from "@/types";
import api from "./axios";
import { mapPrediction } from "./mappers";

export const predictionsApi = {
  predict: async (client_id: string): Promise<Prediction> => {
    const response = await api.post(`/predictions/client/${client_id}`);
    return mapPrediction(response.data);
  },

  getAll: async (page = 1, limit = 10): Promise<Prediction[]> => {
    const response = await api.get("/dashboard/latest-predictions", {
      params: { limit: page * limit },
    });
    return (response.data.predictions ?? response.data).map(mapPrediction);
  },

  getHistory: async (client_id: string): Promise<Prediction[]> => {
    const response = await api.get(`/dashboard/score-evolution/${client_id}`);
    return (response.data.predictions ?? response.data).map(mapPrediction);
  },
};
