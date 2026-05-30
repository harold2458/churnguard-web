import type { CommercialAction } from "@/types";
import api from "./axios";
import { mapAction, mapActionPayload } from "./mappers";

export const actionsApi = {
  getAll: async (): Promise<CommercialAction[]> => {
    const response = await api.get("/actions");
    return (response.data.actions ?? response.data).map(mapAction);
  },
  getBoard: async (): Promise<CommercialAction[]> => {
    const response = await api.get("/actions/board");
    const data = response.data.actions ?? response.data;
    if (Array.isArray(data)) return data.map(mapAction);
    return (Object.values(data).flat() as Parameters<typeof mapAction>[0][]).map(
      mapAction
    );
  },
  create: async (data: Partial<CommercialAction>) => {
    const response = await api.post("/actions", mapActionPayload(data));
    return mapAction(response.data);
  },
  update: async (id: string, data: Partial<CommercialAction>) => {
    const response = await api.patch(`/actions/${id}`, mapActionPayload(data));
    return mapAction(response.data);
  },
  markDone: async (id: string) => {
    const response = await api.patch(`/actions/${id}/done`);
    return mapAction(response.data);
  },
};
