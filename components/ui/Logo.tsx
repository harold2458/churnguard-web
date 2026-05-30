import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-600/20">
        <ShieldCheck className="h-5 w-5" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block text-lg font-bold tracking-tight text-slate-950">
            ChurnGuard
          </span>
          <span className="block text-xs font-medium text-slate-500">
            AI Retention Suite
          </span>
        </span>
      )}
    </Link>
  );
}
