import { useEffect, useMemo, useState } from "react";
import { defaultBoard } from "@/lib/default-data";
import type { BoardData, Task, TaskPayload } from "@/lib/types";
import { nanoid } from "nanoid";

const STORAGE_KEY = "kanban-app-board";

const cloneBoard = (data: BoardData): BoardData => JSON.parse(JSON.stringify(data)) as BoardData;

const cleanBoard = (data: BoardData): BoardData => {
  const taskIds = new Set(Object.keys(data.tasks));
  return {
    tasks: { ...data.tasks },
    columns: data.columns.map((column) => ({
      ...column,
      taskIds: column.taskIds.filter((id) => taskIds.has(id)),
    })),
  };
};

export const useBoardState = () => {
  const [board, setBoard] = useState<BoardData>(() => {
    if (typeof window === "undefined") {
      return cloneBoard(defaultBoard);
    }

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        return cloneBoard(defaultBoard);
      }
      const parsed = JSON.parse(stored) as BoardData;
      return cleanBoard(parsed);
    } catch {
      return cloneBoard(defaultBoard);
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  }, [board]);

  const tasksByColumn = useMemo(
    () =>
      board.columns.map((column) => ({
        ...column,
        tasks: column.taskIds.map((taskId) => board.tasks[taskId]).filter(Boolean),
      })),
    [board],
  );

  const addTask = (columnId: string, payload: TaskPayload) => {
    const id = nanoid();
    const task: Task = {
      id,
      title: payload.title,
      description: payload.description,
      dueDate: payload.dueDate,
      priority: payload.priority,
      createdAt: new Date().toISOString(),
    };

    setBoard((prev) => ({
      tasks: {
        ...prev.tasks,
        [id]: task,
      },
      columns: prev.columns.map((column) =>
        column.id === columnId ? { ...column, taskIds: [...column.taskIds, id] } : column,
      ),
    }));
  };

  const updateTask = (taskId: string, partial: TaskPayload) => {
    setBoard((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [taskId]: {
          ...prev.tasks[taskId],
          ...partial,
        },
      },
    }));
  };

  const removeTask = (taskId: string) => {
    setBoard((prev) => ({
      tasks: Object.fromEntries(Object.entries(prev.tasks).filter(([id]) => id !== taskId)),
      columns: prev.columns.map((column) => ({
        ...column,
        taskIds: column.taskIds.filter((id) => id !== taskId),
      })),
    }));
  };

  const moveTask = (taskId: string, sourceColumnId: string, destinationColumnId: string, targetIndex: number) => {
    setBoard((prev) => {
      const columns = prev.columns.map((column) => {
        if (column.id === sourceColumnId) {
          return {
            ...column,
            taskIds: column.taskIds.filter((id) => id !== taskId),
          };
        }
        return column;
      });

      const destination = columns.find((column) => column.id === destinationColumnId);
      if (!destination) {
        return prev;
      }

      const updatedTaskIds = [...destination.taskIds];
      updatedTaskIds.splice(targetIndex, 0, taskId);

      const updatedColumns = columns.map((column) =>
        column.id === destinationColumnId ? { ...column, taskIds: updatedTaskIds } : column,
      );

      return {
        ...prev,
        columns: updatedColumns,
      };
    });
  };

  return {
    board,
    tasksByColumn,
    addTask,
    updateTask,
    removeTask,
    moveTask,
    setBoard,
  };
};
