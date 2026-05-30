"use client";

import { Download } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import {
  ChurnEvolutionChart,
  RiskFactorsChart,
  RiskPieChart,
} from "@/components/charts/AnalyticsCharts";
import { churnEvolution, riskFactors } from "@/lib/mock-data";

// Export Excel
function exportExcel() {
  const rows = [
    ["Rapport ChurnGuard", "", "", ""],
    ["", "", "", ""],
    ["KPIs", "", "", ""],
    ["Reduction churn estimee", "-18%", "", ""],
    ["MRR protege", "428K FCFA", "", ""],
    ["Actions fermees", "312", "", ""],
    ["", "", "", ""],
    ["Evolution du churn", "", "", ""],
    ["Mois", "Taux de churn (%)", "", ""],
    ...churnEvolution.map((d) => [d.mois, d.churn, "", ""]),
    ["", "", "", ""],
    ["Top facteurs de risque", "", "", ""],
    ["Feature", "Impact", "", ""],
    ...riskFactors.map((d) => [d.feature, d.impact, "", ""]),
    ["", "", "", ""],
    ["Repartition des risques", "", "", ""],
    ["Niveau", "Pourcentage (%)", "", ""],
    ["Faible", 52, "", ""],
    ["Modere", 26, "", ""],
    ["Eleve", 14, "", ""],
    ["Critique", 8, "", ""],
  ];

  const csvContent =
    "\uFEFF" +
    rows.map((row) => row.map((cell) => `"${cell}"`).join(";")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rapport-churnguard-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// Export PDF
function exportPdf() {
  const riskData = [
    { name: "Faible", value: 52, color: "#10b981" },
    { name: "Modere", value: 26, color: "#f59e0b" },
    { name: "Eleve", value: 14, color: "#f97316" },
    { name: "Critique", value: 8, color: "#e11d48" },
  ];

  const html = `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <title>Rapport ChurnGuard</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; color: #0f172a; padding: 40px; font-size: 13px; }
        h1 { font-size: 24px; font-weight: 700; margin-bottom: 4px; }
        .subtitle { color: #64748b; margin-bottom: 32px; font-size: 13px; }
        h2 { font-size: 15px; font-weight: 600; margin-bottom: 12px; margin-top: 28px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
        .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 8px; }
        .kpi { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; }
        .kpi-label { font-size: 12px; color: #64748b; margin-bottom: 6px; }
        .kpi-value { font-size: 26px; font-weight: 700; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th { background: #f1f5f9; text-align: left; padding: 8px 12px; font-size: 12px; color: #475569; font-weight: 600; }
        td { padding: 8px 12px; border-bottom: 1px solid #f1f5f9; }
        tr:last-child td { border-bottom: none; }
        .badge { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 11px; font-weight: 600; }
        .faible  { background: #d1fae5; color: #065f46; }
        .modere  { background: #fef3c7; color: #92400e; }
        .eleve   { background: #ffedd5; color: #9a3412; }
        .critique{ background: #ffe4e6; color: #9f1239; }
        .bar-wrap { background: #f1f5f9; border-radius: 4px; height: 10px; width: 100%; }
        .bar { background: #2563eb; border-radius: 4px; height: 10px; }
        footer { margin-top: 40px; color: #94a3b8; font-size: 11px; text-align: center; }
      </style>
    </head>
    <body>
      <h1>Rapport ChurnGuard</h1>
      <p class="subtitle">Genere le ${new Date().toLocaleDateString("fr-FR", { dateStyle: "long" })}</p>

      <h2>KPIs principaux</h2>
      <div class="kpis">
        <div class="kpi">
          <div class="kpi-label">Reduction churn estimee</div>
          <div class="kpi-value">-18%</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">MRR protege</div>
          <div class="kpi-value">428K</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Actions fermees</div>
          <div class="kpi-value">312</div>
        </div>
      </div>

      <h2>Evolution du churn</h2>
      <table>
        <thead><tr><th>Mois</th><th>Taux de churn (%)</th></tr></thead>
        <tbody>
          ${churnEvolution.map((d) => `<tr><td>${d.mois}</td><td>${d.churn}%</td></tr>`).join("")}
        </tbody>
      </table>

      <h2>Top facteurs de risque</h2>
      <table>
        <thead><tr><th>Feature</th><th>Impact</th><th style="width:200px"></th></tr></thead>
        <tbody>
          ${riskFactors
            .map(
              (d) => `
            <tr>
              <td>${d.feature}</td>
              <td>${d.impact}%</td>
              <td><div class="bar-wrap"><div class="bar" style="width:${Math.min(d.impact, 100)}%"></div></div></td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>

      <h2>Repartition des risques</h2>
      <table>
        <thead><tr><th>Niveau</th><th>Pourcentage</th></tr></thead>
        <tbody>
          ${riskData
            .map(
              (d) => `
            <tr>
              <td><span class="badge ${d.name.toLowerCase()}">${d.name}</span></td>
              <td>${d.value}%</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>

      <footer>ChurnGuard — Rapport genere automatiquement</footer>
    </body>
    </html>
  `;

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
    win.close();
  }, 500);
}

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Rapports"
        description="Statistiques globales, graphiques, rapports detailles et exports PDF/Excel."
        action={
          <div className="flex gap-2">
            <button
              onClick={exportPdf}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              PDF
            </button>
            <button
              onClick={exportExcel}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Excel
            </button>
          </div>
        }
      />
      <div className="grid gap-4 xl:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Reduction churn estimee</p>
          <p className="mt-3 text-4xl font-bold text-slate-950">-18%</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">MRR protege</p>
          <p className="mt-3 text-4xl font-bold text-slate-950">428K</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Actions fermees</p>
          <p className="mt-3 text-4xl font-bold text-slate-950">312</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChurnEvolutionChart />
        <RiskPieChart />
      </div>
      <div className="mt-6">
        <RiskFactorsChart />
      </div>
    </>
  );
}