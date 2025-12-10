import { useState } from "react";
import type { KanbanViewProps, KanbanTask } from "./KanbanBoard.types";
import { KanbanColumnComponent } from "./KanbanColumn";
import { TaskModal } from "./TaskModal";
import { useDragAndDrop } from "../../hooks/useDragAndDrop";

export const KanbanBoard = ({
  columns,
  tasks,
  onTaskMove,
  onTaskCreate,
  onTaskUpdate,
  onTaskDelete,
}: KanbanViewProps) => {
  const { state, startDrag, dragOver, endDrag } = useDragAndDrop();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<KanbanTask | undefined>();

  const handleAddTaskClick = (columnId: string) => {
    setActiveColumnId(columnId);
    setEditingTask(undefined);
    setModalOpen(true);
  };

  const handleEditTask = (task: KanbanTask) => {
    setActiveColumnId(task.status);
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = (partial: Partial<KanbanTask>) => {
    if (editingTask) {
      onTaskUpdate(editingTask.id, partial);
    } else if (activeColumnId) {
      const id = `task-${Date.now()}`;
      const newTask: KanbanTask = {
        id,
        title: partial.title ?? "Untitled",
        description: partial.description,
        priority: partial.priority,
        assignee: partial.assignee,
        tags: partial.tags ?? [],
        status: activeColumnId,
        createdAt: new Date(),
        dueDate: partial.dueDate,
      };
      onTaskCreate(activeColumnId, newTask);
    }
  };

  const handleDeleteFromModal = () => {
    if (editingTask) {
      onTaskDelete(editingTask.id);
    }
  };

  const handleCardDrop = () => {
    const { draggedTaskId, sourceColumnId, overColumnId, overIndex } = state;
    if (
      draggedTaskId &&
      sourceColumnId &&
      overColumnId &&
      overIndex != null
    ) {
      onTaskMove(draggedTaskId, sourceColumnId, overColumnId, overIndex);
    }
    endDrag();
  };

  return (
    <div
      className="flex gap-4 overflow-x-auto py-4 px-2"
      aria-label="Kanban board"
    >
      {columns.map(column => {
        const columnTasks = column.taskIds
          .map(id => tasks[id])
          .filter(Boolean);

        return (
          <KanbanColumnComponent
            key={column.id}
            column={column}
            tasks={columnTasks}
            onAddTask={() => handleAddTaskClick(column.id)}
            onEditTask={handleEditTask}
            onDeleteTask={onTaskDelete}
            onCardDragStart={startDrag}
            onCardDragEnter={dragOver}
            onCardDrop={handleCardDrop}
          />
        );
      })}

      <TaskModal
        isOpen={modalOpen}
        columnId={activeColumnId ?? ""}
        initialTask={editingTask}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
        onDelete={editingTask ? handleDeleteFromModal : undefined}
      />
    </div>
  );
};
