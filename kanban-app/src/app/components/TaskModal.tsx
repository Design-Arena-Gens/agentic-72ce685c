"use client";

import { createPortal } from "react-dom";
import type { Task, TaskPayload } from "@/lib/types";
import { TaskForm } from "./TaskForm";

type Props = {
  task: Task | null;
  onClose: () => void;
  onSave: (taskId: string, payload: TaskPayload) => void;
};

export function TaskModal({ task, onClose, onSave }: Props) {
  if (!task) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-zinc-900/10 dark:bg-zinc-900 dark:ring-zinc-700">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Edit task</h3>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            X
          </button>
        </div>
        <TaskForm
          initialValues={task}
          submitLabel="Save changes"
          onSubmit={(values) => {
            onSave(task.id, values);
            onClose();
          }}
          onCancel={onClose}
        />
      </div>
    </div>,
    document.body,
  );
}
