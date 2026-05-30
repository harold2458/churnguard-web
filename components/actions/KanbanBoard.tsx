"use client";

import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { actionsApi } from "@/lib/api/actions";
import type { ActionStatus, CommercialAction } from "@/types";

const columns: Array<{ id: ActionStatus; title: string }> = [
  { id: "todo", title: "TODO" },
  { id: "en_cours", title: "EN COURS" },
  { id: "termine", title: "TERMINE" },
];

export function KanbanBoard() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["actions", "board"],
    queryFn: actionsApi.getBoard,
  });

  const actions = data ?? [];

  if (isError) {
    return (
      <Card>
        <p className="text-sm font-medium text-rose-700">
          Impossible de charger le board depuis le backend.
        </p>
        {error instanceof Error && (
          <p className="mt-1 text-sm text-rose-500">{error.message}</p>
        )}
      </Card>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {columns.map((column) => (
        <Card key={column.id} className="min-h-[520px] bg-slate-50">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold tracking-wide text-slate-700">
              {column.title}
            </h2>
            <Badge>{actions.filter((action) => action.statut === column.id).length}</Badge>
          </div>
          <div className="space-y-3">
            {isLoading &&
              Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} className="h-28" />
              ))}
            {!isLoading &&
              actions.filter((action) => action.statut === column.id).length === 0 && (
                <p className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-slate-500">
                  Aucune action.
                </p>
              )}
            {actions
              .filter((action) => action.statut === column.id)
              .map((action, index) => (
                <ActionCard
                  key={action._id || `${column.id}-${action.client_id}-${index}`}
                  action={action}
                />
              ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

function ActionCard({ action }: { action: CommercialAction }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-950">{action.titre}</h3>
        <Badge tone={action.priorite}>{action.priorite}</Badge>
      </div>
      <p className="mt-2 text-sm text-slate-500">{action.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>{action.client_nom}</span>
        <span>{action.echeance ?? "Sans echeance"}</span>
      </div>
    </article>
  );
}
