"use client";

import { useState } from "react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { TaskCard } from "./TaskCard";
import type { Column as ColumnType, Task, TaskPayload } from "@/lib/types";
import { TaskForm } from "./TaskForm";

type Props = {
  column: ColumnType & { tasks: Task[] };
  onAddTask: (columnId: string, values: TaskPayload) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

export function Column({ column, onAddTask, onEditTask, onDeleteTask }: Props) {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="flex h-full min-w-[280px] max-w-[320px] flex-col rounded-2xl bg-zinc-100/70 p-4 ring-1 ring-transparent transition hover:ring-indigo-200 dark:bg-zinc-900/60">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">{column.title}</h2>
        <span className="rounded-full bg-white px-2 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-900/60 dark:text-zinc-400">
          {column.tasks.length}
        </span>
      </div>
      <Droppable droppableId={column.id} type="task">
        {(droppableProvided, snapshot) => (
          <div
            ref={droppableProvided.innerRef}
            {...droppableProvided.droppableProps}
            className="flex flex-1 flex-col gap-3"
          >
            <div
              className={`flex flex-1 flex-col gap-3 rounded-xl border border-dashed border-transparent p-1 transition ${
                snapshot.isDraggingOver ? "border-indigo-300 bg-indigo-100/60 dark:border-indigo-500/40 dark:bg-indigo-900/20" : ""
              }`}
            >
              {column.tasks.map((task, taskIndex) => (
                <Draggable draggableId={task.id} index={taskIndex} key={task.id}>
                  {(taskProvided) => (
                    <div ref={taskProvided.innerRef} {...taskProvided.draggableProps} {...taskProvided.dragHandleProps}>
                      <TaskCard task={task} onEdit={onEditTask} onDelete={onDeleteTask} />
                    </div>
                  )}
                </Draggable>
              ))}
              {droppableProvided.placeholder}
            </div>
            {isAdding ? (
              <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-100 dark:bg-zinc-900/70 dark:ring-zinc-800">
                <TaskForm
                  submitLabel="Create task"
                  onSubmit={(values) => {
                    onAddTask(column.id, values);
                    setIsAdding(false);
                  }}
                  onCancel={() => setIsAdding(false)}
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAdding(true)}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-zinc-300 bg-white/60 px-3 py-4 text-sm font-medium text-zinc-500 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-950/40 dark:text-zinc-400 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
              >
                + Add task
              </button>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
