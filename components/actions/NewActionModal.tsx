"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { actionsApi } from "@/lib/api/actions";
import { clientsApi } from "@/lib/api/clients";
import type { CommercialAction } from "@/types";

const defaultAction: Partial<CommercialAction> = {
  titre: "",
  description: "",
  statut: "todo",
  priorite: "moyenne",
  client_id: "",
  echeance: "",
};

export function NewActionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<Partial<CommercialAction>>(defaultAction);

  const clientsQuery = useQuery({
    queryKey: ["clients-list"],
    queryFn: () => clientsApi.getAll(1, 100),
    enabled: open,
  });

  const mutation = useMutation({
    mutationFn: actionsApi.create,
    onSuccess: () => {
      toast.success("Action creee");
      queryClient.invalidateQueries({ queryKey: ["actions"] });
      setForm(defaultAction);
      onClose();
    },
    onError: () => {
      toast.error("Creation impossible");
    },
  });

  if (!open) return null;

  const update = <K extends keyof CommercialAction>(
    key: K,
    value: CommercialAction[K]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const clients = clientsQuery.data?.clients ?? [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate(form);
        }}
        className="w-full max-w-lg rounded-lg bg-white p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Nouvelle action</h2>
            <p className="text-sm text-slate-500">
              Creer un plan de retention pour un client.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {/* Client */}
          <label className="block text-sm font-medium text-slate-700">
            Client
            <select
              required
              value={form.client_id ?? ""}
              onChange={(e) => update("client_id", e.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
            >
              <option value="">Selectionner un client</option>
              {clients.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.nom} {c.prenom}
                </option>
              ))}
            </select>
          </label>

          {/* Titre */}
          <label className="block text-sm font-medium text-slate-700">
            Titre
            <input
              required
              type="text"
              value={form.titre ?? ""}
              onChange={(e) => update("titre", e.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-blue-500"
              placeholder="Ex: Appel de retention"
            />
          </label>

          {/* Description */}
          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea
              required
              rows={3}
              value={form.description ?? ""}
              onChange={(e) => update("description", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-500"
              placeholder="Decrivez l'action a effectuer..."
            />
          </label>

          <div className="grid grid-cols-2 gap-4">
            {/* Priorité */}
            <label className="block text-sm font-medium text-slate-700">
              Priorite
              <select
                value={form.priorite ?? "moyenne"}
                onChange={(e) =>
                  update("priorite", e.target.value as CommercialAction["priorite"])
                }
                className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
              >
                <option value="basse">Basse</option>
                <option value="moyenne">Moyenne</option>
                <option value="haute">Haute</option>
                <option value="critique">Critique</option>
              </select>
            </label>

            {/* Statut */}
            <label className="block text-sm font-medium text-slate-700">
              Statut
              <select
                value={form.statut ?? "todo"}
                onChange={(e) =>
                  update("statut", e.target.value as CommercialAction["statut"])
                }
                className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
              >
                <option value="todo">TODO</option>
                <option value="en_cours">EN COURS</option>
                <option value="termine">TERMINE</option>
              </select>
            </label>
          </div>

          {/* Échéance */}
          <label className="block text-sm font-medium text-slate-700">
            Echeance
            <input
              type="date"
              value={form.echeance ?? ""}
              onChange={(e) => update("echeance", e.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-blue-500"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700"
          >
            Annuler
          </button>
          <button
            disabled={mutation.isPending}
            className="h-10 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white disabled:opacity-60"
          >
            {mutation.isPending ? "Creation..." : "Creer l'action"}
          </button>
        </div>
      </form>
    </div>
  );
}