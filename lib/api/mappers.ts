import type {
  ActionStatus,
  Alert,
  BackendActionStatus,
  Client,
  CommercialAction,
  Prediction,
  User,
} from "@/types";

type BackendClient = Client & {
  id?: string;
  derniere_prediction?: string | null;
};

type BackendAlert = Omit<Alert, "_id"> & {
  id?: string;
  _id?: string;
};

type BackendAction = {
  id: string;
  client_id: string;
  commercial_id?: string;
  type_action: string;
  description: string;
  note?: string | null;
  priorite?: "urgent" | "important" | "optionnel";
  resultat?: string | null;
  statut: BackendActionStatus;
  date_suivi?: string | null;
  created_at?: string;
  updated_at?: string;
};

type BackendPrediction = {
  id?: string;
  client_id: string;
  score?: number;
  score_churn?: number;
  score_pct?: number;
  niveau?: string;
  niveau_risque?: string;
  top_raisons_shap?: Prediction["top_raisons_shap"];
  recommandations?: string[];
  date_prediction?: string;
};

type BackendUser = {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: User["role"];
  is_active: boolean;
  created_at: string;
};

export const mapUser = (user: BackendUser): User => ({
  _id: user.id,
  nom_complet: `${user.prenom} ${user.nom}`.trim(),
  email: user.email,
  role: user.role,
  actif: user.is_active,
  created_at: user.created_at,
});

export const mapClient = (client: BackendClient): Client => ({
  ...client,
  _id: client._id ?? client.id ?? "",
  derniere_pred: client.derniere_pred ?? client.derniere_prediction ?? null,
});

export const mapAlert = (alert: BackendAlert): Alert => ({
  ...alert,
  _id: alert._id ?? alert.id ?? "",
});

const statusFromBackend: Record<BackendActionStatus, ActionStatus> = {
  en_attente: "todo",
  faite: "termine",
  annulee: "termine",
};

const statusToBackend: Record<ActionStatus, BackendActionStatus> = {
  todo: "en_attente",
  en_cours: "en_attente",
  termine: "faite",
};

const priorityFromBackend = {
  urgent: "critique",
  important: "haute",
  optionnel: "basse",
} as const;

export const mapAction = (action: BackendAction): CommercialAction => ({
  _id:
    action.id ??
    [
      action.client_id,
      action.commercial_id,
      action.type_action,
      action.created_at,
    ]
      .filter(Boolean)
      .join("-"),
  client_id: action.client_id,
  client_nom: action.client_id,
  titre: action.type_action,
  description: action.description,
  statut: statusFromBackend[action.statut] ?? "todo",
  priorite: priorityFromBackend[action.priorite ?? "important"],
  responsable: action.commercial_id,
  echeance: action.date_suivi ?? undefined,
  created_at: action.created_at,
});

export const mapActionPayload = (action: Partial<CommercialAction>) => ({
  client_id: action.client_id,
  type_action: action.titre,
  description: action.description,
  note: action.responsable,
  statut: action.statut ? statusToBackend[action.statut] : undefined,
  date_suivi: action.echeance,
});

export const mapPrediction = (prediction: BackendPrediction): Prediction => ({
  _id: prediction.id ?? prediction.client_id,
  client_id: prediction.client_id,
  score: prediction.score ?? prediction.score_churn ?? prediction.score_pct ?? 0,
  niveau: prediction.niveau ?? prediction.niveau_risque ?? "inconnu",
  top_raisons_shap: prediction.top_raisons_shap ?? [],
  recommandations: prediction.recommandations ?? [],
  date_prediction: prediction.date_prediction ?? new Date().toISOString(),
});
