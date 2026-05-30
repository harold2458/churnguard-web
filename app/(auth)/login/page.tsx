"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Connexion reussie");
    } catch {
      toast.error("Identifiants invalides ou API indisponible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="glass-panel w-full max-w-md rounded-lg p-6">
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-blue-600 text-white">
        <ShieldCheck className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-bold text-slate-950">Connexion</h1>
      <p className="mt-1 text-sm text-slate-500">
        Accedez a votre cockpit anti-churn.
      </p>
      <div className="mt-6 space-y-4">
        <Input label="Email" type="email" value={email} onChange={setEmail} />
        <PasswordInput
          label="Mot de passe"
          value={password}
          onChange={setPassword}
          show={showPassword}
          onToggle={() => setShowPassword((prev) => !prev)}
        />
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <Link href="/forgot-password" className="font-medium text-blue-600">
          Mot de passe oublie
        </Link>
        <Link href="/register" className="font-medium text-slate-600">
          Creer un compte
        </Link>
      </div>
      <button
        disabled={loading}
        className="mt-6 h-11 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}

function Input({
  label,
  type,
  value,
  onChange,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={type === "email" ? "email" : "off"}
        suppressHydrationWarning
        className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function PasswordInput({
  label,
  value,
  onChange,
  show,
  onToggle,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="relative mt-2">
        <input
          required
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
          aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </label>
  );
}