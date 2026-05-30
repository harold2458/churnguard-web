"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Eye } from "lucide-react";
import toast from "react-hot-toast";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { alertsApi } from "@/lib/api/alerts";
import { formatDate, formatPercent } from "@/utils/format";

export default function AlertsPage() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["alerts"],
    queryFn: () => alertsApi.getAll(1, 20),
  });

  const markRead = useMutation({
    mutationFn: alertsApi.markAsRead,
    onSuccess: () => {
      toast.success("Alerte marquee comme lue");
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
    },
    onError: () => toast.error("Impossible de marquer comme lue"),
  });

  const markDone = useMutation({
    mutationFn: alertsApi.markAsDone,
    onSuccess: () => {
      toast.success("Alerte traitee");
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
    },
    onError: () => toast.error("Impossible de traiter l'alerte"),
  });

  const alerts = data?.alerts ?? [];

  return (
    <>
      <PageHeader
        title="Alertes intelligentes"
        description="Priorites, statut lu/non lu et traitement des signaux critiques."
      />
      <Card>
        <div className="grid gap-3">
          {isLoading &&
            Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-24" />
            ))}
          {isError && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              Impossible de charger les alertes.
              {error instanceof Error ? ` ${error.message}` : ""}
            </p>
          )}
          {!isLoading && !isError && alerts.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              Aucune alerte disponible.
            </p>
          )}
          {alerts.map((alert) => (
            <div
              key={alert._id}
              className="grid gap-3 rounded-lg border border-slate-200 p-4 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-slate-950">{alert.client_nom}</h2>
                  <Badge tone={alert.niveau}>{alert.niveau}</Badge>
                  {!alert.lue && <Badge tone="critique">non lue</Badge>}
                  {alert.traitee && <Badge tone="faible">traitee</Badge>}
                </div>
                <p className="mt-2 text-sm text-slate-500">{alert.motif}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {formatDate(alert.created_at)} — score{" "}
                  {formatPercent(alert.score_avant)} vers{" "}
                  {formatPercent(alert.score_apres)}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => markRead.mutate(alert._id)}
                  disabled={alert.lue || markRead.isPending}
                  title="Marquer comme lue"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  onClick={() => markDone.mutate(alert._id)}
                  disabled={alert.traitee || markDone.isPending}
                  title="Marquer comme traitee"
                  className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white disabled:opacity-40"
                >
                  <CheckCircle2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}