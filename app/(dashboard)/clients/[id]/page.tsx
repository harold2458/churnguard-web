"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { BrainCircuit, PhoneCall, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { clientsApi } from "@/lib/api/clients";
import { formatCurrency, formatPercent } from "@/utils/format";

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const clientQuery = useQuery({
    queryKey: ["client", id],
    queryFn: () => clientsApi.getById(id),
  });
  const recommendationsQuery = useQuery({
    queryKey: ["client", id, "recommendations"],
    queryFn: () => clientsApi.recommendations(id),
  });
  const shapQuery = useQuery({
    queryKey: ["client", id, "shap"],
    queryFn: () => clientsApi.shap(id),
  });
  const profileQuery = useQuery({
    queryKey: ["client", id, "profile"],
    queryFn: () => clientsApi.profile(id),
  });

  const client = clientQuery.data;
  const recommendations = extractRecommendations(recommendationsQuery.data);
  const shapFactors = extractShapFactors(shapQuery.data);
  const profileItems = extractProfileItems(profileQuery.data);

  if (clientQuery.isLoading) {
    return (
      <>
        <PageHeader
          title="Chargement client"
          description="Recuperation du profil depuis le backend."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </>
    );
  }

  if (!client) {
    return (
      <>
        <PageHeader
          title="Client introuvable"
          description="Le backend n'a retourne aucun client pour cet identifiant."
        />
        <Card>
          <p className="text-sm text-slate-500">
            Verifiez que le client existe et que votre session est valide.
          </p>
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={[client.prenom, client.nom].filter(Boolean).join(" ")}
        description="Profil comportemental, score IA, recommandations et explicabilite SHAP."
        action={<Badge tone={String(client.niveau_risque)}>{client.niveau_risque}</Badge>}
      />
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Score churn</p>
              <p className="mt-2 text-5xl font-bold text-slate-950">
                {formatPercent(client.score_churn)}
              </p>
            </div>
            <BrainCircuit className="h-12 w-12 text-blue-600" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <Info label="Contrat" value={client.Contract} />
            <Info label="Anciennete" value={`${client.tenure} mois`} />
            <Info label="Internet" value={client.InternetService} />
            <Info label="Charges" value={formatCurrency(client.MonthlyCharges)} />
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-slate-950">Recommandations IA</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {recommendations.length === 0 && (
              <p className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-slate-500">
                Aucune recommandation disponible.
              </p>
            )}
            {recommendations.map((item, i) => (
              <div key={i} className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                <Sparkles className="mb-3 h-5 w-5 text-blue-600" />
                <p className="text-sm font-medium text-blue-950">{String(item)}</p>
              </div>
            ))}
          </div>
          <button className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
            <PhoneCall className="h-4 w-4" />
            Creer une action commerciale
          </button>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-slate-950">SHAP explainability</h2>
          <div className="mt-4 space-y-4">
            {shapFactors.length === 0 && (
              <p className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-slate-500">
                Aucune explication SHAP disponible.
              </p>
            )}
            {shapFactors.map((factor, i) => (
              <div key={i}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{factor.feature}</span>
                  <span className="font-semibold">{Math.round(factor.impact * 100)}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-blue-600"
                    style={{ width: `${Math.min(Math.abs(factor.impact * 100), 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-slate-950">Historique comportemental</h2>
          <div className="mt-4 space-y-3">
            {profileItems.length === 0 && (
              <p className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-slate-500">
                Aucun historique comportemental disponible.
              </p>
            )}
            {profileItems.map((item, i) => (
              <div key={i} className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                {String(item)}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function extractRecommendations(data: unknown): string[] {
  if (Array.isArray(data)) return data.map(String);
  if (data && typeof data === "object" && "recommandations" in data) {
    const value = (data as { recommandations?: unknown }).recommandations;
    return Array.isArray(value) ? value.map(String) : [];
  }
  return [];
}

function extractShapFactors(data: unknown): Array<{ feature: string; impact: number }> {
  const value =
    data && typeof data === "object" && "top_raisons_shap" in data
      ? (data as { top_raisons_shap?: unknown }).top_raisons_shap
      : data;

  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const factor = item as { feature?: unknown; impact?: unknown };
      return {
        feature: String(factor.feature ?? "Facteur"),
        impact: Number(factor.impact ?? 0),
      };
    })
    .filter(Boolean) as Array<{ feature: string; impact: number }>;
}

function extractProfileItems(data: unknown): string[] {
  if (!data || typeof data !== "object") return [];
  return Object.entries(data)
    .slice(0, 6)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
}