import { useState, useCallback } from "react";

interface DragState {
  isDragging: boolean;
  draggedTaskId: string | null;
  sourceColumnId: string | null;
  sourceIndex: number | null;
  overColumnId: string | null;
  overIndex: number | null;
}

export const useDragAndDrop = () => {
  const [state, setState] = useState<DragState>({
    isDragging: false,
    draggedTaskId: null,
    sourceColumnId: null,
    sourceIndex: null,
    overColumnId: null,
    overIndex: null,
  });

  const startDrag = useCallback(
    (taskId: string, columnId: string, index: number) => {
      setState({
        isDragging: true,
        draggedTaskId: taskId,
        sourceColumnId: columnId,
        sourceIndex: index,
        overColumnId: columnId,
        overIndex: index,
      });
    },
    []
  );

  const dragOver = useCallback((columnId: string, index: number) => {
    setState(prev => ({
      ...prev,
      overColumnId: columnId,
      overIndex: index,
    }));
  }, []);

  const endDrag = useCallback(() => {
    setState({
      isDragging: false,
      draggedTaskId: null,
      sourceColumnId: null,
      sourceIndex: null,
      overColumnId: null,
      overIndex: null,
    });
  }, []);

  return { state, startDrag, dragOver, endDrag };
};
