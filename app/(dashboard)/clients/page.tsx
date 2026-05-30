"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { NewClientModal } from "@/components/clients/NewClientModal";
import { clientsApi } from "@/lib/api/clients";
import { formatCurrency, formatDate, formatPercent } from "@/utils/format";

export default function ClientsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["clients"],
    queryFn: () => clientsApi.getAll(1, 20),
  });

  const clients = data?.clients ?? [];

  return (
    <>
      <PageHeader
        title="Clients"
        description="Recherche, filtres, scoring churn et profils comportementaux."
        action={
          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            Nouveau client
          </button>
        }
      />
      <NewClientModal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
      <Card>
        {isError && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            Impossible de charger les clients depuis le backend.
            {error instanceof Error ? ` ${error.message}` : ""}
          </div>
        )}
        <div className="mb-4 grid gap-3 md:grid-cols-[1fr_180px_180px]">
          <label className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
            <Search className="h-4 w-4" />
            <input className="w-full bg-transparent outline-none" placeholder="Rechercher un client" />
          </label>
          <select className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm">
            <option>Tous les risques</option>
            <option>Critique</option>
            <option>Eleve</option>
            <option>Modere</option>
          </select>
          <select className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm">
            <option>Tri: score churn</option>
            <option>Charges mensuelles</option>
            <option>Anciennete</option>
          </select>
        </div>
        {isLoading && (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-14" />
            ))}
          </div>
        )}
        {!isLoading && !isError && clients.length === 0 && (
          <div className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
            Aucun client trouve dans le backend.
          </div>
        )}
        {!isLoading && clients.length > 0 && <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3">Client</th>
                <th>Contrat</th>
                <th>Internet</th>
                <th>Charges</th>
                <th>Score</th>
                <th>Risque</th>
                <th>Derniere prediction</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client._id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-4">
                    <Link href={`/clients/${client._id}`} className="font-semibold text-blue-700">
                      {client.nom}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {[client.prenom, client.gender].filter(Boolean).join(" - ")}
                    </p>
                  </td>
                  <td>{client.Contract}</td>
                  <td>{client.InternetService}</td>
                  <td>{formatCurrency(client.MonthlyCharges)}</td>
                  <td>{formatPercent(client.score_churn)}</td>
                  <td><Badge tone={String(client.niveau_risque)}>{client.niveau_risque}</Badge></td>
                  <td>{formatDate(client.derniere_pred)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>}
      </Card>
    </>
  );
}
