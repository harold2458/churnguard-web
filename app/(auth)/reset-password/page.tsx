"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authApi } from "@/lib/api/auth";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="glass-panel w-full max-w-md rounded-lg p-6">Chargement...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordForm() {
  const params = useSearchParams();
  const [password, setPassword] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    await authApi.resetPassword(params.get("token") ?? "", password);
    toast.success("Mot de passe reinitialise");
  };

  return (
    <form onSubmit={submit} className="glass-panel w-full max-w-md rounded-lg p-6">
      <h1 className="text-2xl font-bold text-slate-950">Nouveau mot de passe</h1>
      <label className="mt-6 block text-sm font-medium text-slate-700">
        Mot de passe
        <input
          required
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
        />
      </label>
      <button className="mt-6 h-11 w-full rounded-lg bg-blue-600 font-semibold text-white">
        Reinitialiser
      </button>
    </form>
  );
}
