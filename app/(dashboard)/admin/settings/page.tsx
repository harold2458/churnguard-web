import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export default function AdminSettingsPage() {
  return (
    <>
      <PageHeader
        title="Parametres systeme"
        description="Configuration FastAPI, seuils de risque, notifications et securite."
      />
      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Seuil critique churn
            <input defaultValue="0.75" className="mt-2 h-11 w-full rounded-lg border border-slate-200 px-3" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Frequence notifications
            <select className="mt-2 h-11 w-full rounded-lg border border-slate-200 px-3">
              <option>Temps reel</option>
              <option>Horaire</option>
              <option>Quotidien</option>
            </select>
          </label>
        </div>
        <button className="mt-6 h-10 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
          Enregistrer
        </button>
      </Card>
    </>
  );
}
