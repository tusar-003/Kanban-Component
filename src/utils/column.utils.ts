import type { KanbanColumn } from "../components/KanbanBoard/KanbanBoard.types";

export const getColumnTaskCount = (column: KanbanColumn): number =>
  column.taskIds.length;

export const isColumnOverLimit = (column: KanbanColumn): boolean => {
  if (column.maxTasks == null) return false;
  return column.taskIds.length > column.maxTasks;
};
