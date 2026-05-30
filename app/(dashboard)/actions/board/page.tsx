import { PageHeader } from "@/components/ui/PageHeader";
import { KanbanBoard } from "@/components/actions/KanbanBoard";

export default function ActionsBoardPage() {
  return (
    <>
      <PageHeader
        title="Kanban retention"
        description="Vue prioritaire style Trello: TODO, EN COURS et TERMINE."
      />
      <KanbanBoard />
    </>
  );
}
