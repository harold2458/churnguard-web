import { cn } from "@/utils/cn";

const styles: Record<string, string> = {
  critique: "bg-rose-50 text-rose-700 ring-rose-200",
  eleve: "bg-orange-50 text-orange-700 ring-orange-200",
  modere: "bg-amber-50 text-amber-700 ring-amber-200",
  faible: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  admin: "bg-blue-50 text-blue-700 ring-blue-200",
  manager: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  commercial: "bg-slate-50 text-slate-700 ring-slate-200",
};

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        styles[tone] ?? "bg-slate-100 text-slate-700 ring-slate-200",
        className
      )}
    >
      {children}
    </span>
  );
}
