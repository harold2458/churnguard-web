"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BrainCircuit,
  ChartNoAxesCombined,
  FileBarChart,
  Gauge,
  KanbanSquare,
  Search,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/utils/cn";
import { useAuth } from "@/hooks/useAuth";
import type { UserRole } from "@/types";

const navItems: Array<{
  href: string;
  label: string;
  icon: typeof Gauge;
  roles: UserRole[];
}> = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge, roles: ["admin", "manager"] },
  { href: "/clients", label: "Clients", icon: Users, roles: ["admin", "manager", "commercial"] },
  { href: "/alerts", label: "Alertes", icon: Bell, roles: ["admin", "manager", "commercial"] },
  { href: "/actions", label: "Actions", icon: KanbanSquare, roles: ["admin", "manager", "commercial"] },
  { href: "/predictions", label: "Predictions", icon: BrainCircuit, roles: ["admin", "manager", "commercial"] },
  { href: "/reports", label: "Rapports", icon: FileBarChart, roles: ["admin", "manager"] },
  { href: "/notifications", label: "Notifications", icon: ChartNoAxesCombined, roles: ["admin", "manager"] },
  { href: "/search", label: "Recherche", icon: Search, roles: ["admin", "manager", "commercial"] },
  { href: "/settings", label: "Parametres", icon: Settings, roles: ["admin", "manager"] },
];

const adminItems: Array<{
  href: string;
  label: string;
  icon: typeof Gauge;
  roles: UserRole[];
}> = [
  { href: "/admin/users", label: "Utilisateurs", icon: Shield, roles: ["admin"] },
  { href: "/admin/model", label: "Modele IA", icon: BrainCircuit, roles: ["admin"] },
  { href: "/admin/settings", label: "Systeme", icon: Settings, roles: ["admin"] },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const role = (user?.role ?? "commercial") as UserRole;

  const visibleNav = navItems.filter((item) => item.roles.includes(role));
  const visibleAdmin = adminItems.filter((item) => item.roles.includes(role));

  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white px-4 py-5 lg:sticky lg:top-0 lg:flex lg:flex-col">
      <Logo />
      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {visibleNav.map((item) => (
          <NavLink key={item.href} {...item} active={pathname === item.href} />
        ))}
        {visibleAdmin.length > 0 && (
          <>
            <div className="my-4 h-px bg-slate-200" />
            <p className="px-3 text-xs font-semibold uppercase text-slate-400">
              Administration
            </p>
            {visibleAdmin.map((item) => (
              <NavLink
                key={item.href}
                {...item}
                active={pathname.startsWith(item.href)}
              />
            ))}
          </>
        )}
      </nav>
      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm font-semibold text-blue-950">AI Monitoring</p>
        <p className="mt-1 text-xs text-blue-700">
          Modele actif, surveillance churn en continu.
        </p>
      </div>
    </aside>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof Gauge;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600",
        active && "bg-blue-600 text-white shadow-sm shadow-blue-600/20",
        !active && "hover:bg-slate-100 hover:text-slate-950"
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}