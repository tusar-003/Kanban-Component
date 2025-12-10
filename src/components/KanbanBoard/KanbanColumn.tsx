import type { KanbanColumn, KanbanTask } from "./KanbanBoard.types";
import { KanbanCard } from "./KanbanCard";
import { Button } from "../primitives/Button";

interface KanbanColumnProps {
  column: KanbanColumn;
  tasks: KanbanTask[];
  onAddTask: () => void;
  onEditTask: (task: KanbanTask) => void;
  onDeleteTask: (taskId: string) => void;
  onCardDragStart: (taskId: string, columnId: string, index: number) => void;
  onCardDragEnter: (columnId: string, index: number) => void;
  onCardDrop: () => void;
}

export const KanbanColumnComponent = ({
  column,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onCardDragStart,
  onCardDragEnter,
  onCardDrop,
}: KanbanColumnProps) => {
  return (
    <section
      className="flex flex-col bg-neutral-50 rounded-xl border border-neutral-200 p-3 w-72 max-h-[80vh]"
      role="region"
      aria-label={`${column.title} column. ${column.taskIds.length} tasks.`}
    >
      <header className="flex items-center justify-between mb-2 sticky top-0 bg-neutral-50 z-10">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900">
            {column.title}
          </h3>
          <p className="text-xs text-neutral-500">
            {column.taskIds.length} tasks
            {column.maxTasks ? ` / ${column.maxTasks}` : ""}
          </p>
        </div>
      </header>

      <div className="mt-2 flex-1 overflow-y-auto space-y-2">
        {tasks.length === 0 && (
          <p className="text-xs text-neutral-500 italic">No tasks yet</p>
        )}
        {tasks.map((task, index) => (
          <KanbanCard
            key={task.id}
            task={task}
            columnId={column.id}
            index={index}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onDragStart={onCardDragStart}
            onDragEnter={onCardDragEnter}
            onDrop={onCardDrop}
          />
        ))}
      </div>

      <footer className="mt-3">
        <Button
          type="button"
          variant="ghost"
          className="w-full text-xs"
          onClick={onAddTask}
        >
          + Add Task
        </Button>
      </footer>
    </section>
  );
};
