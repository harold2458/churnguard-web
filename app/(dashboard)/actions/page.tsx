"use client";

import { useState } from "react";
import Link from "next/link";
import { KanbanSquare, Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { KanbanBoard } from "@/components/actions/KanbanBoard";
import { NewActionModal } from "@/components/actions/NewActionModal";

export default function ActionsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <>
      <PageHeader
        title="Actions commerciales"
        description="Creation, edition, suivi et historique des plans de retention."
        action={
          <div className="flex gap-2">
            <Link
              href="/actions/board"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700"
            >
              <KanbanSquare className="h-4 w-4" />
              Board
            </Link>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Nouvelle action
            </button>
          </div>
        }
      />
      <KanbanBoard />
      <NewActionModal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </>
  );
}