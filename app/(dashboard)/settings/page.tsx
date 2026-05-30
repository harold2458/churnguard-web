"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { authApi } from "@/lib/api/auth";

export default function SettingsPage() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    await authApi.changePassword(oldPassword, newPassword);
    toast.success("Mot de passe modifie");
  };

  return (
    <>
      <PageHeader
        title="Parametres"
        description="Profil utilisateur, securite JWT et preferences de notifications."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-slate-950">Profil utilisateur</h2>
          <div className="mt-4 space-y-3">
            <input className="h-11 w-full rounded-lg border border-slate-200 px-3" placeholder="Nom complet" />
            <input className="h-11 w-full rounded-lg border border-slate-200 px-3" placeholder="Email" />
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-slate-950">Changer le mot de passe</h2>
          <form onSubmit={submit} className="mt-4 space-y-3">
            <input type="password" value={oldPassword} onChange={(event) => setOldPassword(event.target.value)} className="h-11 w-full rounded-lg border border-slate-200 px-3" placeholder="Ancien mot de passe" />
            <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="h-11 w-full rounded-lg border border-slate-200 px-3" placeholder="Nouveau mot de passe" />
            <button className="h-10 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
              Enregistrer
            </button>
          </form>
        </Card>
      </div>
    </>
  );
}
