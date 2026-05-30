"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { authApi } from "@/lib/api/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    await authApi.forgotPassword(email);
    toast.success("Instructions envoyees si le compte existe");
  };

  return (
    <form onSubmit={submit} className="glass-panel w-full max-w-md rounded-lg p-6">
      <h1 className="text-2xl font-bold text-slate-950">Mot de passe oublie</h1>
      <p className="mt-1 text-sm text-slate-500">
        Recevez un lien de reinitialisation securise.
      </p>
      <label className="mt-6 block text-sm font-medium text-slate-700">
        Email
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-blue-500"
        />
      </label>
      <button className="mt-6 h-11 w-full rounded-lg bg-blue-600 font-semibold text-white">
        Envoyer
      </button>
    </form>
  );
}
