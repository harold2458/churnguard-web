export type UserRole = "admin" | "manager" | "commercial";
export type RiskLevel = "faible" | "modere" | "eleve" | "critique";
export type ActionStatus = "todo" | "en_cours" | "termine";
export type BackendActionStatus = "en_attente" | "faite" | "annulee";

export interface User {
  _id: string;
  nom_complet: string;
  email: string;
  role: UserRole;
  actif: boolean;
  created_at: string;
}

export interface Client {
  _id: string;
  nom: string;
  prenom?: string;
  email?: string;
  telephone?: string | null;
  gender: "Male" | "Female";
  SeniorCitizen: 0 | 1;
  Partner: "Yes" | "No";
  Dependents: "Yes" | "No";
  tenure: number;
  PhoneService: "Yes" | "No";
  MultipleLines: "Yes" | "No" | "No phone service";
  InternetService: "DSL" | "Fiber optic" | "No";
  OnlineSecurity: "Yes" | "No" | "No internet service";
  OnlineBackup: "Yes" | "No" | "No internet service";
  DeviceProtection: "Yes" | "No" | "No internet service";
  TechSupport: "Yes" | "No" | "No internet service";
  StreamingTV: "Yes" | "No" | "No internet service";
  StreamingMovies: "Yes" | "No" | "No internet service";
  Contract: "Month-to-month" | "One year" | "Two year";
  PaperlessBilling: "Yes" | "No";
  PaymentMethod:
    | "Electronic check"
    | "Mailed check"
    | "Bank transfer (automatic)"
    | "Credit card (automatic)";
  MonthlyCharges: number;
  TotalCharges: number;
  statut_actif?: boolean;
  score_churn?: number | null;
  niveau_risque?: RiskLevel | string | null;
  derniere_pred?: string | null;
  created_at?: string;
}

export interface Alert {
  _id: string;
  client_id: string;
  client_nom: string;
  niveau: string;
  motif: string;
  score_avant?: number | null;
  score_apres: number;
  lue: boolean;
  traitee?: boolean;
  traitee_par?: string | null;
  traitee_le?: string | null;
  created_at: string;
}

export interface CommercialAction {
  _id: string;
  client_id?: string;
  client_nom: string;
  titre: string;
  description: string;
  statut: ActionStatus;
  priorite: "basse" | "moyenne" | "haute" | "critique";
  responsable?: string;
  echeance?: string;
  created_at?: string;
}

export interface Prediction {
  _id: string;
  client_id: string;
  client_nom?: string;
  score: number;
  niveau: string;
  top_raisons_shap: Array<{ feature: string; valeur?: number; impact: number }>;
  recommandations: string[];
  date_prediction: string;
}
