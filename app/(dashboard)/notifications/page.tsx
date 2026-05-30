"use client";

import { useQuery } from "@tanstack/react-query";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { miscApi } from "@/lib/api/misc";
import { formatDate } from "@/utils/format";

export default function NotificationsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notifications"],
    queryFn: miscApi.notifications,
  });
  const notifications = Array.isArray(data) ? data : [];

  return (
    <>
      <PageHeader
        title="Centre de notifications"
        description="Notifications temps reel, alertes critiques et suivi de lecture."
        action={
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
            <CheckCheck className="h-4 w-4" />
            Tout marquer lu
          </button>
        }
      />
      <Card>
        <div className="space-y-3">
          {isLoading &&
            Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-20" />
            ))}
          {isError && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              Impossible de charger les notifications.
            </p>
          )}
          {!isLoading && !isError && notifications.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              Aucune notification disponible.
            </p>
          )}
          {notifications.map((notification) => (
            <div key={String(notification.id ?? notification._id)} className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600">
                  <Bell className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-950">
                    {notification.titre ?? notification.title ?? "Notification"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {notification.message ?? notification.motif ?? ""}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatDate(notification.created_at)}
                  </p>
                </div>
              </div>
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-500">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
