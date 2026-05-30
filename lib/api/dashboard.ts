import api from "./axios";

export interface DashboardStats {
  nombre_total_clients: number;
  nombre_clients_a_risque: number;
  clients_critiques: number;
  mrr_a_risque: number;
  taux_moyen_churn: number;
  repartition_risques: Record<string, number>;
}

export interface DashboardClientWatchItem {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string | null;
  MonthlyCharges: number;
  score_churn: number | null;
  niveau_risque: string | null;
  derniere_prediction: string | null;
}

export interface DashboardAlertItem {
  id: string;
  client_id: string;
  client_nom: string;
  niveau: string;
  motif: string;
  score_avant: number | null;
  score_apres: number;
  lue: boolean;
  traitee: boolean;
  created_at: string;
}

export interface DashboardHome {
  kpis: DashboardStats;
  alertes_non_traitees: number;
  a_surveiller_aujourdhui: DashboardClientWatchItem[];
  dernieres_alertes: DashboardAlertItem[];
}

export interface DashboardPredictionItem {
  id: string;
  client_id: string;
  score: number;
  niveau: string;
  top_raisons_shap: Record<string, unknown>[];
  recommandations: string[];
  date_prediction: string;
}

export interface DashboardRiskFactor {
  feature: string;
  impact_moyen: number;
  count: number;
}

export interface DashboardUnresolvedAlerts {
  alertes_non_traitees: number;
}

export interface DashboardScoreEvolutionItem {
  id: string;
  client_id: string;
  score: number;
  niveau: string;
  date_prediction: string;
}

export const dashboardApi = {
  // Dashboard principal
  getHome: async (): Promise<DashboardHome> => {
    const response = await api.get("/dashboard/home");
    return response.data;
  },

  // KPIs globaux
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get("/dashboard/stats");
    return response.data;
  },

  // Alertes non traitées
  getUnresolvedAlerts: async (): Promise<DashboardUnresolvedAlerts> => {
    const response = await api.get("/dashboard/unresolved-alerts");
    return response.data;
  },

  // Clients à surveiller aujourd'hui
  getClientsToWatch: async (): Promise<DashboardClientWatchItem[]> => {
    const response = await api.get("/dashboard/clients-to-watch");
    return response.data;
  },

  // Dernières prédictions
  getLatestPredictions: async (): Promise<DashboardPredictionItem[]> => {
    const response = await api.get("/dashboard/latest-predictions");
    return response.data;
  },

  // Facteurs de risque principaux
  getRiskFactors: async (): Promise<DashboardRiskFactor[]> => {
    const response = await api.get("/dashboard/top-risk-factors");
    return response.data;
  },

  // Evolution des scores
  getScoreEvolution: async (
    client_id: string
  ): Promise<DashboardScoreEvolutionItem[]> => {
    const response = await api.get(
      `/dashboard/score-evolution/${client_id}`
    );
    return response.data;
  },

  // Dernières alertes
  getLatestAlerts: async (): Promise<DashboardAlertItem[]> => {
    const response = await api.get("/dashboard/unresolved-alerts");
    return response.data;
  },
};
