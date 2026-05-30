"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { churnEvolution, riskFactors } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);
  return mounted;
}

const riskData = [
  { name: "Faible", value: 52, color: "#10b981" },
  { name: "Modere", value: 26, color: "#f59e0b" },
  { name: "Eleve", value: 14, color: "#f97316" },
  { name: "Critique", value: 8, color: "#e11d48" },
];

export function ChurnEvolutionChart() {
  const mounted = useMounted();

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-950">
        Evolution du churn
      </h2>
      <div className="mt-4 h-72">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={churnEvolution}>
              <defs>
                <linearGradient id="churn" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="mois" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Area
                dataKey="churn"
                stroke="#2563eb"
                fill="url(#churn)"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}

export function RiskFactorsChart() {
  const mounted = useMounted();

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-950">
        Top facteurs de risque
      </h2>
      <div className="mt-4 h-72">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={riskFactors} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" />
              <YAxis
                dataKey="feature"
                type="category"
                width={140}
                stroke="#64748b"
                tick={{ fontSize: 12 }}
              />
              <Tooltip />
              <Bar dataKey="impact" fill="#2563eb" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}

export function RiskPieChart() {
  const mounted = useMounted();

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-950">
        Repartition des risques
      </h2>
      <div className="mt-4 h-72">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={riskData} dataKey="value" innerRadius={60} outerRadius={92}>
                {riskData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}
