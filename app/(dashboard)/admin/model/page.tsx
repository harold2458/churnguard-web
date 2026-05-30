import { RotateCcw } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export default function AdminModelPage() {
  return (
    <>
      <PageHeader
        title="Modele IA"
        description="Metriques du modele, precision, rappel, AUC et reentrainement."
        action={
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
            <RotateCcw className="h-4 w-4" />
            Reentrainer
          </button>
        }
      />
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Accuracy", "94.2%"],
          ["Precision", "91.7%"],
          ["Recall", "88.9%"],
          ["AUC", "0.96"],
        ].map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-950">{value}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
