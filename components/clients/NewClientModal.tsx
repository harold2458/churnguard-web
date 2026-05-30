"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { clientsApi, type ClientCreate } from "@/lib/api/clients";

const defaultClient: ClientCreate = {
  nom: "",
  prenom: "",
  email: "",
  telephone: "",
  gender: "Female",
  SeniorCitizen: 0,
  Partner: "No",
  Dependents: "No",
  tenure: 0,
  PhoneService: "Yes",
  MultipleLines: "No",
  InternetService: "Fiber optic",
  OnlineSecurity: "No",
  OnlineBackup: "No",
  DeviceProtection: "No",
  TechSupport: "No",
  StreamingTV: "No",
  StreamingMovies: "No",
  Contract: "Month-to-month",
  PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check",
  MonthlyCharges: 0,
  TotalCharges: 0,
  statut_actif: true,
};

export function NewClientModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ClientCreate>(defaultClient);
  const mutation = useMutation({
    mutationFn: clientsApi.create,
    onSuccess: () => {
      toast.success("Client cree");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      setForm(defaultClient);
      onClose();
    },
    onError: () => {
      toast.error("Creation client impossible");
    },
  });

  if (!open) return null;

  const update = <K extends keyof ClientCreate>(key: K, value: ClientCreate[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const internetOptions = ["No", "Yes", "No internet service"] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          mutation.mutate(form);
        }}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Nouveau client</h2>
            <p className="text-sm text-slate-500">
              Les champs telecom avances sont pre-remplis et modifiables.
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

        {/* Informations personnelles */}
        <Section title="Informations personnelles">
          <Field label="Nom" value={form.nom} onChange={(v) => update("nom", v)} />
          <Field label="Prenom" value={form.prenom ?? ""} onChange={(v) => update("prenom", v)} />
          <Field label="Email" type="email" value={form.email ?? ""} onChange={(v) => update("email", v)} />
          <Field label="Telephone" value={form.telephone ?? ""} onChange={(v) => update("telephone", v)} />
          <Select
            label="Genre"
            value={form.gender}
            options={["Female", "Male"]}
            onChange={(v) => update("gender", v as ClientCreate["gender"])}
          />
          <Select
            label="Senior"
            value={String(form.SeniorCitizen)}
            options={["0", "1"]}
            labels={["Non", "Oui"]}
            onChange={(v) => update("SeniorCitizen", Number(v) as 0 | 1)}
          />
          <Select
            label="Partenaire"
            value={form.Partner}
            options={["No", "Yes"]}
            labels={["Non", "Oui"]}
            onChange={(v) => update("Partner", v as ClientCreate["Partner"])}
          />
          <Select
            label="Dependants"
            value={form.Dependents}
            options={["No", "Yes"]}
            labels={["Non", "Oui"]}
            onChange={(v) => update("Dependents", v as ClientCreate["Dependents"])}
          />
        </Section>

        {/* Contrat & facturation */}
        <Section title="Contrat & facturation">
          <NumberField label="Anciennete (mois)" value={form.tenure} onChange={(v) => update("tenure", v)} />
          <Select
            label="Contrat"
            value={form.Contract}
            options={["Month-to-month", "One year", "Two year"]}
            onChange={(v) => update("Contract", v as ClientCreate["Contract"])}
          />
          <Select
            label="Facturation sans papier"
            value={form.PaperlessBilling}
            options={["No", "Yes"]}
            labels={["Non", "Oui"]}
            onChange={(v) => update("PaperlessBilling", v as ClientCreate["PaperlessBilling"])}
          />
          <Select
            label="Mode paiement"
            value={form.PaymentMethod}
            options={["Electronic check", "Mailed check", "Bank transfer (automatic)", "Credit card (automatic)"]}
            onChange={(v) => update("PaymentMethod", v as ClientCreate["PaymentMethod"])}
          />
          <NumberField label="Charges mensuelles" value={form.MonthlyCharges} onChange={(v) => update("MonthlyCharges", v)} />
          <NumberField label="Charges totales" value={form.TotalCharges} onChange={(v) => update("TotalCharges", v)} />
        </Section>

        {/* Services téléphoniques */}
        <Section title="Services telephoniques">
          <Select
            label="Service telephone"
            value={form.PhoneService}
            options={["Yes", "No"]}
            labels={["Oui", "Non"]}
            onChange={(v) => update("PhoneService", v as ClientCreate["PhoneService"])}
          />
          <Select
            label="Lignes multiples"
            value={form.MultipleLines}
            options={["No", "Yes", "No phone service"]}
            labels={["Non", "Oui", "Pas de service"]}
            onChange={(v) => update("MultipleLines", v as ClientCreate["MultipleLines"])}
          />
        </Section>

        {/* Services Internet */}
        <Section title="Services Internet">
          <Select
            label="Internet"
            value={form.InternetService}
            options={["Fiber optic", "DSL", "No"]}
            labels={["Fibre optique", "DSL", "Aucun"]}
            onChange={(v) => update("InternetService", v as ClientCreate["InternetService"])}
          />
          <Select
            label="Securite en ligne"
            value={form.OnlineSecurity}
            options={[...internetOptions]}
            labels={["Non", "Oui", "Pas d'internet"]}
            onChange={(v) => update("OnlineSecurity", v as ClientCreate["OnlineSecurity"])}
          />
          <Select
            label="Sauvegarde en ligne"
            value={form.OnlineBackup}
            options={[...internetOptions]}
            labels={["Non", "Oui", "Pas d'internet"]}
            onChange={(v) => update("OnlineBackup", v as ClientCreate["OnlineBackup"])}
          />
          <Select
            label="Protection appareil"
            value={form.DeviceProtection}
            options={[...internetOptions]}
            labels={["Non", "Oui", "Pas d'internet"]}
            onChange={(v) => update("DeviceProtection", v as ClientCreate["DeviceProtection"])}
          />
          <Select
            label="Support technique"
            value={form.TechSupport}
            options={[...internetOptions]}
            labels={["Non", "Oui", "Pas d'internet"]}
            onChange={(v) => update("TechSupport", v as ClientCreate["TechSupport"])}
          />
          <Select
            label="Streaming TV"
            value={form.StreamingTV}
            options={[...internetOptions]}
            labels={["Non", "Oui", "Pas d'internet"]}
            onChange={(v) => update("StreamingTV", v as ClientCreate["StreamingTV"])}
          />
          <Select
            label="Streaming films"
            value={form.StreamingMovies}
            options={[...internetOptions]}
            labels={["Non", "Oui", "Pas d'internet"]}
            onChange={(v) => update("StreamingMovies", v as ClientCreate["StreamingMovies"])}
          />
        </Section>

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
            {mutation.isPending ? "Creation..." : "Creer le client"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        required={label !== "Telephone"}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-blue-500"
      />
    </label>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        required
        min={0}
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-blue-500"
      />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  labels,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  labels?: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
      >
        {options.map((option, i) => (
          <option key={option} value={option}>
            {labels ? labels[i] : option}
          </option>
        ))}
      </select>
    </label>
  );
}