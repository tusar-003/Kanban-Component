import type { KanbanPriority } from "../components/KanbanBoard/KanbanBoard.types";

export const isOverdue = (dueDate: Date): boolean => {
  return new Date() > dueDate;
};

export const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map(part => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const getPriorityColor = (priority: KanbanPriority | undefined): string => {
  const base =
    "border-l-4 bg-neutral-50 text-neutral-700 border-neutral-300";
  if (!priority) return base;

  const map: Record<KanbanPriority, string> = {
    low: "border-l-4 border-primary-300 bg-primary-50 text-primary-700",
    medium: "border-l-4 border-warning-500 bg-warning-50 text-warning-700",
    high: "border-l-4 border-orange-500 bg-orange-50 text-orange-700",
    urgent: "border-l-4 border-error-500 bg-error-50 text-error-700",
  };
  return map[priority] ?? base;
};

export const reorderTasks = (
  tasks: string[],
  startIndex: number,
  endIndex: number
): string[] => {
  const result = [...tasks];
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

export const moveTaskBetweenColumns = (
  sourceColumn: string[],
  destColumn: string[],
  sourceIndex: number,
  destIndex: number
): { source: string[]; destination: string[] } => {
  const sourceClone = [...sourceColumn];
  const destClone = [...destColumn];
  const [removed] = sourceClone.splice(sourceIndex, 1);
  destClone.splice(destIndex, 0, removed);
  return { source: sourceClone, destination: destClone };
};
