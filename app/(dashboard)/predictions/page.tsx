"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { BrainCircuit, Play } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { predictionsApi } from "@/lib/api/predictions";
import { clientsApi } from "@/lib/api/clients";
import { formatDate, formatPercent } from "@/utils/format";

export default function PredictionsPage() {
  const queryClient = useQueryClient();
  const [selectedClientId, setSelectedClientId] = useState("");
  const [formError, setFormError] = useState("");

  // Récupère la liste des clients pour le dropdown
  const { data: clientsData } = useQuery({
    queryKey: ["clients"],
    queryFn: () => clientsApi.getAll(1, 100),
  });

  const clients = clientsData?.clients ?? [];

  // Récupère la liste des prédictions
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => predictionsApi.getAll(1, 20),
  });

  const { mutate: lancerPrediction, isPending } = useMutation({
    mutationFn: () => predictionsApi.predict(selectedClientId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["predictions"] });
      setSelectedClientId("");
      setFormError("");
    },
    onError: (err) => {
      setFormError(
        err instanceof Error ? err.message : "Erreur lors du lancement."
      );
    },
  });

  const handleLancer = () => {
    if (!selectedClientId) {
      setFormError("Veuillez sélectionner un client.");
      return;
    }
    setFormError("");
    lancerPrediction();
  };

  const predictions = data ?? [];

  return (
    <>
      <PageHeader
        title="Predictions IA"
        description="Calcul du score churn, historique, visualisation et analyse explicable."
        action={
          <div className="flex items-center gap-2">
            <div className="flex flex-col gap-1">
              <select
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
                disabled={isPending}
                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none disabled:opacity-50"
              >
                <option value="">Sélectionner un client...</option>
                {clients.map((client) => (
                  <option key={client._id} value={client._id}>
                    {client.nom ?? client._id}
                  </option>
                ))}
              </select>
              {formError && (
                <p className="text-xs text-rose-500">{formError}</p>
              )}
            </div>
            <button
              onClick={handleLancer}
              disabled={isPending || !selectedClientId}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              {isPending ? "Lancement..." : "Lancer prediction"}
            </button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {isLoading &&
          Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-64" />
          ))}

        {isError && (
          <Card className="lg:col-span-2">
            <p className="text-sm font-medium text-rose-700">
              Impossible de charger les predictions.
            </p>
            {error instanceof Error && (
              <p className="mt-1 text-sm text-rose-500">{error.message}</p>
            )}
          </Card>
        )}

        {!isLoading && !isError && predictions.length === 0 && (
          <Card className="lg:col-span-2">
            <p className="text-sm text-slate-500">
              Aucune prediction recente disponible.
            </p>
          </Card>
        )}

        {predictions.map((prediction) => (
          <Card key={prediction._id}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Client</p>
                <h2 className="mt-1 text-lg font-semibold text-slate-950">
                  {prediction.client_nom ?? prediction.client_id}
                </h2>
              </div>
              <Badge tone={prediction.niveau}>{prediction.niveau}</Badge>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-lg bg-blue-50 text-blue-600">
                <BrainCircuit className="h-8 w-8" />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-950">
                  {formatPercent(prediction.score)}
                </p>
                <p className="text-sm text-slate-500">
                  {formatDate(prediction.date_prediction)}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {prediction.top_raisons_shap.map((reason) => (
                <div
                  key={reason.feature}
                  className="flex justify-between rounded-lg bg-slate-50 p-3 text-sm"
                >
                  <span>{reason.feature}</span>
                  <span className="font-semibold">
                    {formatPercent(reason.impact)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}