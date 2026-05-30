"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { authApi } from "@/lib/api/auth";
import type { UserRole } from "@/types";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nom_complet: "",
    email: "",
    password: "",
    confirm_password: "",
    role: "commercial" as UserRole,
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (form.password !== form.confirm_password) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }
    setLoading(true);
    try {
      await authApi.register(form);
      const session = await authApi.login({
        email: form.email,
        password: form.password,
      });
      authApi.saveSession(session);
      const profile = await authApi.getProfile();
      authApi.saveUser(profile);
      toast.success("Compte cree. Bienvenue !");
      router.push("/dashboard");
    } catch (error) {
      toast.error(getRegisterError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="glass-panel w-full max-w-md rounded-lg p-6">
      <h1 className="text-2xl font-bold text-slate-950">Creer un compte</h1>
      <p className="mt-1 text-sm text-slate-500">
        Invitez une equipe admin, manager ou commerciale.
      </p>
      <div className="mt-6 space-y-4">
        <Field
          label="Nom complet"
          value={form.nom_complet}
          onChange={(nom_complet) => setForm({ ...form, nom_complet })}
        />
        <Field
          label="Email"
          type="email"
          value={form.email}
          onChange={(email) => setForm({ ...form, email })}
        />
        <PasswordField
          label="Mot de passe"
          minLength={8}
          value={form.password}
          onChange={(password) => setForm({ ...form, password })}
          show={showPassword}
          onToggle={() => setShowPassword((prev) => !prev)}
        />
        <PasswordField
          label="Confirmer le mot de passe"
          minLength={8}
          value={form.confirm_password}
          onChange={(confirm_password) => setForm({ ...form, confirm_password })}
          show={showConfirm}
          onToggle={() => setShowConfirm((prev) => !prev)}
        />
        <label className="block text-sm font-medium text-slate-700">
          Role
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
            className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="commercial">Commercial</option>
          </select>
        </label>
      </div>
      <button
        disabled={loading}
        className="mt-6 h-11 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Creation..." : "Creer le compte"}
      </button>
      <Link href="/login" className="mt-4 block text-center text-sm font-medium text-blue-600">
        Deja inscrit
      </Link>
    </form>
  );
}

function Field({
  label,
  type = "text",
  value,
  onChange,
  minLength,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  minLength?: number;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        required
        minLength={minLength}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  show,
  onToggle,
  minLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  show: boolean;
  onToggle: () => void;
  minLength?: number;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="relative mt-2">
        <input
          required
          minLength={minLength}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="current-password"
          suppressHydrationWarning
          className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 pr-10 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          aria-label={show ? "Masquer" : "Afficher"}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </label>
  );
}

function getRegisterError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    if (Array.isArray(detail)) return detail.map((i) => i.msg).filter(Boolean).join(", ");
    if (typeof detail === "string") return detail;
    if (error.response?.status === 500) return "Erreur serveur backend pendant l'inscription.";
    if (error.response?.status) return `Erreur backend ${error.response.status}.`;
    if (error.request) return "Backend injoignable ou bloque par CORS.";
  }
  return "Inscription impossible. Verifiez les champs.";
}