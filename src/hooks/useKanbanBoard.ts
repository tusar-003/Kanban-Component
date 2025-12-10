import { useState, useCallback } from "react";
import type { KanbanColumn, KanbanTask, KanbanViewProps } from "../components/KanbanBoard/KanbanBoard.types";

interface UseKanbanOptions {
  initialColumns: KanbanColumn[];
  initialTasks: Record<string, KanbanTask>;
}

export const useKanbanBoard = ({ initialColumns, initialTasks }: UseKanbanOptions) => {
  const [columns, setColumns] = useState<KanbanColumn[]>(initialColumns);
  const [tasks, setTasks] = useState<Record<string, KanbanTask>>(initialTasks);

  const onTaskMove: KanbanViewProps["onTaskMove"] = useCallback(
    (taskId, fromColumnId, toColumnId, newIndex) => {
      setColumns(prev => {
        const clone = prev.map(col => ({ ...col, taskIds: [...col.taskIds] }));
        const fromCol = clone.find(c => c.id === fromColumnId);
        const toCol = clone.find(c => c.id === toColumnId);
        if (!fromCol || !toCol) return prev;

        fromCol.taskIds = fromCol.taskIds.filter(id => id !== taskId);
        toCol.taskIds.splice(newIndex, 0, taskId);

        return clone;
      });

      setTasks(prev => ({
        ...prev,
        [taskId]: { ...prev[taskId], status: toColumnId },
      }));
    },
    []
  );

  const onTaskCreate: KanbanViewProps["onTaskCreate"] = useCallback((columnId, task) => {
    setTasks(prev => ({ ...prev, [task.id]: task }));
    setColumns(prev =>
      prev.map(col =>
        col.id === columnId ? { ...col, taskIds: [...col.taskIds, task.id] } : col
      )
    );
  }, []);

  const onTaskUpdate: KanbanViewProps["onTaskUpdate"] = useCallback((taskId, updates) => {
    setTasks(prev => ({
      ...prev,
      [taskId]: { ...prev[taskId], ...updates },
    }));
  }, []);

  const onTaskDelete: KanbanViewProps["onTaskDelete"] = useCallback(taskId => {
    setTasks(prev => {
      const clone = { ...prev };
      delete clone[taskId];
      return clone;
    });
    setColumns(prev =>
      prev.map(col => ({
        ...col,
        taskIds: col.taskIds.filter(id => id !== taskId),
      }))
    );
  }, []);

  return { columns, tasks, onTaskMove, onTaskCreate, onTaskUpdate, onTaskDelete };
};
