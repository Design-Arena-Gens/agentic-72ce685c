"use client";

import { useMemo, useState } from "react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { Column } from "./Column";
import { useBoardState } from "@/hooks/useBoardState";
import type { Task } from "@/lib/types";
import { TaskModal } from "./TaskModal";

export function Board() {
  const { tasksByColumn, addTask, updateTask, removeTask, moveTask } = useBoardState();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const totalTasks = useMemo(() => tasksByColumn.reduce((sum, column) => sum + column.tasks.length, 0), [tasksByColumn]);

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    moveTask(draggableId, source.droppableId, destination.droppableId, destination.index);
  };

  return (
    <div className="flex min-h-screen flex-col gap-8 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-10 text-white sm:px-10 lg:px-14">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.4em] text-indigo-300">Product operations</span>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Kanban Control Center</h1>
          <p className="max-w-2xl text-sm text-indigo-100/80 sm:text-base">
            Plan, prioritize and track the flow of work across your team. Drag cards to update their status, add new tasks, and keep priorities clear.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-indigo-100 backdrop-blur">
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{totalTasks} tasks</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-indigo-100 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            Active sprints
          </div>
        </div>
      </header>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex flex-1 gap-6 overflow-x-auto pb-8">
          {tasksByColumn.map((column) => (
            <div key={column.id} className="flex-shrink-0">
              <Column
                column={column}
                onAddTask={addTask}
                onEditTask={(task) => setActiveTask(task)}
                onDeleteTask={removeTask}
              />
            </div>
          ))}
        </div>
      </DragDropContext>

      <TaskModal
        task={activeTask}
        onClose={() => setActiveTask(null)}
        onSave={(taskId, payload) => {
          updateTask(taskId, payload);
        }}
      />
    </div>
  );
}
