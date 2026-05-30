"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { miscApi } from "@/lib/api/misc";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { data, isFetching, isError } = useQuery({
    queryKey: ["search", query],
    queryFn: () => miscApi.search(query),
    enabled: query.trim().length >= 2,
  });
  const results = normalizeResults(data);

  return (
    <>
      <PageHeader
        title="Recherche globale"
        description="Recherche transverse sur clients, alertes, predictions et actions commerciales."
      />
      <Card>
        <label className="flex h-12 items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 text-slate-500">
          <Search className="h-5 w-5" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent outline-none"
            placeholder="Ex: client critique, email, action..."
          />
        </label>
        <div className="mt-6 grid gap-3">
          {isFetching &&
            Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-20" />
            ))}
          {isError && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              Recherche indisponible.
            </p>
          )}
          {!isFetching && query.length < 2 && (
            <p className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              Saisissez au moins 2 caracteres.
            </p>
          )}
          {!isFetching && query.length >= 2 && results.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              Aucun resultat trouve.
            </p>
          )}
          {results.map((result) => (
            <Link key={`${result.type}-${result.id}`} href={result.href} className="rounded-lg border border-slate-200 p-4 hover:bg-slate-50">
              <p className="font-semibold text-slate-950">{result.title}</p>
              <p className="text-sm text-slate-500">{result.description}</p>
            </Link>
          ))}
        </div>
      </Card>
    </>
  );
}

function normalizeResults(data: unknown) {
  const source =
    data && typeof data === "object" && "results" in data
      ? (data as { results?: unknown }).results
      : data;

  if (!Array.isArray(source)) return [];

  return source.map((item) => {
    const record = item as Record<string, unknown>;
    const id = String(record.id ?? record._id ?? record.client_id ?? "");
    const type = String(record.type ?? "client");
    const title = String(record.nom ?? record.client_nom ?? record.titre ?? record.email ?? id);

    return {
      id,
      type,
      title,
      description: String(record.description ?? record.motif ?? record.email ?? type),
      href: type.includes("alert") ? "/alerts" : `/clients/${id}`,
    };
  });
}
