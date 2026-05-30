"use client";

import { useQuery } from "@tanstack/react-query";
import { UserPlus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { adminApi } from "@/lib/api/admin";

const fallbackUsers = [
  {
    _id: "u1",
    nom_complet: "Admin ChurnGuard",
    email: "admin@churnguard.ai",
    role: "admin",
    actif: true,
  },
  {
    _id: "u2",
    nom_complet: "Manager Retention",
    email: "manager@churnguard.ai",
    role: "manager",
    actif: true,
  },
  {
    _id: "u3",
    nom_complet: "Commercial Terrain",
    email: "sales@churnguard.ai",
    role: "commercial",
    actif: true,
  },
];

export default function AdminUsersPage() {
  const { data } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: adminApi.users,
  });
  const users = data?.length ? data : fallbackUsers;

  return (
    <>
      <PageHeader
        title="Gestion utilisateurs"
        description="Roles, invitations, reset password et suppression utilisateur."
        action={
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
            <UserPlus className="h-4 w-4" />
            Inviter
          </button>
        }
      />
      <Card>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3">Nom</th>
              <th>Email</th>
              <th>Role</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b border-slate-100">
                <td className="py-4 font-semibold">{user.nom_complet}</td>
                <td>{user.email}</td>
                <td>
                  <Badge tone={user.role}>{user.role}</Badge>
                </td>
                <td>{user.actif ? "Actif" : "Inactif"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
