"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Bell, Percent, Users } from "lucide-react";
import { dashboardApi } from "@/lib/api/dashboard";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  ChurnEvolutionChart,
  RiskFactorsChart,
  RiskPieChart,
} from "@/components/charts/AnalyticsCharts";
import { formatDate, formatNumber, formatPercent } from "@/utils/format";

export default function DashboardPage() {
  const statsQuery = useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: dashboardApi.getStats,
  });
  const homeQuery = useQuery({
    queryKey: ["dashboard", "home"],
    queryFn: dashboardApi.getHome,
  });
  const predictionsQuery = useQuery({
    queryKey: ["dashboard", "latest-predictions"],
    queryFn: dashboardApi.getLatestPredictions,
  });

  const stats = statsQuery.data ?? homeQuery.data?.kpis;
  const latestPredictions = predictionsQuery.data ?? [];
  const latestAlerts = homeQuery.data?.dernieres_alertes ?? [];
  const watchedClients = homeQuery.data?.a_surveiller_aujourdhui ?? [];
  const unresolved = homeQuery.data?.alertes_non_traitees ?? 0;

  return (
    <>
      <PageHeader
        title="Dashboard analytics"
        description="Pilotage IA du churn, alertes critiques et recommandations de retention."
      />
      {statsQuery.isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-36" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Clients total" value={formatNumber(stats?.nombre_total_clients)} trend="Donnees backend" icon={Users} />
          <StatCard label="Clients a risque" value={formatNumber(stats?.nombre_clients_a_risque)} trend={`${formatNumber(stats?.clients_critiques)} critiques`} icon={AlertTriangle} />
          <StatCard label="Taux de churn" value={formatPercent(stats?.taux_moyen_churn)} trend="Score moyen IA" icon={Percent} />
          <StatCard label="Alertes non resolues" value={String(unresolved)} trend="A traiter" icon={Bell} />
        </div>
      )}

      <div className="mt-6 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <ChurnEvolutionChart />
        <RiskFactorsChart />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_1fr_0.8fr]">
        <Card>
          <h2 className="text-base font-semibold text-slate-950">
            Dernieres predictions
          </h2>
          <div className="mt-4 space-y-3">
            {latestPredictions.length === 0 && (
              <EmptyLine text="Aucune prediction recente disponible." />
            )}
            {latestPredictions.map((prediction) => (
              <div key={prediction.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                <div>
                  <p className="font-medium text-slate-900">{prediction.client_id}</p>
                  <p className="text-xs text-slate-500">{formatDate(prediction.date_prediction)}</p>
                </div>
                <Badge tone={prediction.niveau}>{formatPercent(prediction.score)}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-base font-semibold text-slate-950">
            Alertes recentes
          </h2>
          <div className="mt-4 space-y-3">
            {latestAlerts.length === 0 && (
              <EmptyLine text="Aucune alerte recente disponible." />
            )}
            {latestAlerts.map((alert) => (
              <div key={alert.id} className="rounded-lg border border-slate-100 p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">{alert.client_nom}</p>
                  <Badge tone={alert.niveau}>{alert.niveau}</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-500">{alert.motif}</p>
              </div>
            ))}
          </div>
        </Card>
        <RiskPieChart />
      </div>

      <Card className="mt-6">
        <h2 className="text-base font-semibold text-slate-950">
          Activite recente
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {watchedClients.length === 0 && (
            <EmptyLine text="Aucun client a surveiller aujourd'hui." />
          )}
          {watchedClients.map((client) => (
            <div key={client.id} className="rounded-lg bg-slate-50 p-4">
              <p className="font-medium text-slate-900">{client.prenom} {client.nom}</p>
              <p className="mt-1 text-sm text-slate-500">
                Score mis a jour: {formatPercent(client.score_churn)}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function EmptyLine({ text }: { text: string }) {
  return (
    <p className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-slate-500">
      {text}
    </p>
  );
}
