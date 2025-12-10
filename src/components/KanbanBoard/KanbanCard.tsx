import type { KanbanTask } from "./KanbanBoard.types";
import { getPriorityColor, isOverdue } from "../../utils/task.utils";
import { Avatar } from "../primitives/Avatar";

interface KanbanCardProps {
  task: KanbanTask;
  columnId: string;
  index: number;
  onEdit: (task: KanbanTask) => void;
  onDelete: (taskId: string) => void;
  onDragStart: (taskId: string, columnId: string, index: number) => void;
  onDragEnter: (columnId: string, index: number) => void;
  onDrop: () => void;
}

export const KanbanCard = ({
  task,
  columnId,
  index,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnter,
  onDrop,
}: KanbanCardProps) => {
  const priorityClasses = getPriorityColor(task.priority);

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = e => {
    if (e.key === "Enter") {
      onEdit(task);
    }
  };

  return (
    <div
      className={`bg-white border border-neutral-200 rounded-lg p-3 shadow-card hover:shadow-card-hover transition-shadow cursor-grab active:cursor-grabbing ${priorityClasses}`}
      draggable
      onDragStart={() => onDragStart(task.id, columnId, index)}
      onDragEnter={() => onDragEnter(columnId, index)}
      onDragEnd={onDrop}
      role="button"
      tabIndex={0}
      aria-label={`${task.title}. Status: ${task.status}. Priority: ${task.priority ?? "none"}. Press Enter to edit.`}
      onKeyDown={handleKeyDown}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-medium text-sm text-neutral-900 line-clamp-2">
          {task.title}
        </h4>
        {task.priority && (
          <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 capitalize">
            {task.priority}
          </span>
        )}
      </div>

      {task.description && (
        <p className="text-xs text-neutral-600 mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between mt-2">
        <div className="flex flex-wrap gap-1">
          {task.tags?.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="text-[11px] bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        {task.assignee && <Avatar name={task.assignee} />}
      </div>

      {task.dueDate && (
        <div
          className={`text-xs mt-2 ${
            isOverdue(task.dueDate) ? "text-error-600" : "text-neutral-500"
          }`}
        >
          Due: {task.dueDate.toLocaleDateString()}
        </div>
      )}

      <div className="flex justify-end gap-2 mt-2">
        <button
          className="text-[11px] text-neutral-500 hover:text-neutral-800"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          className="text-[11px] text-error-500 hover:text-error-700"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
