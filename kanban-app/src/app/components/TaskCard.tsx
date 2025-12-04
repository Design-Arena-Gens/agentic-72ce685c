"use client";

import { format } from "date-fns";
import { clsx } from "clsx";
import type { Task } from "@/lib/types";

type Props = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
};

const priorityBadge: Record<Task["priority"], string> = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200",
  high: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200",
};

export function TaskCard({ task, onEdit, onDelete }: Props) {
  return (
    <div className="group flex cursor-pointer flex-col gap-3 rounded-xl border border-transparent bg-white p-4 text-sm shadow-sm ring-1 ring-zinc-100 transition hover:border-indigo-300 hover:ring-indigo-200 dark:bg-zinc-900/70 dark:ring-zinc-800">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{task.title}</h3>
        <span className={clsx("rounded-full px-2 py-1 text-xs font-medium capitalize", priorityBadge[task.priority])}>
          {task.priority}
        </span>
      </div>
      {task.description ? <p className="text-sm text-zinc-600 dark:text-zinc-300">{task.description}</p> : null}
      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span>Created {format(new Date(task.createdAt), "MMM d")}</span>
        {task.dueDate ? <span className="font-medium text-indigo-500 dark:text-indigo-300">{format(new Date(task.dueDate), "MMM d")}</span> : null}
      </div>
      <div className="flex items-center justify-end gap-2 opacity-0 transition group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="rounded-md border border-transparent px-2 py-1 text-xs font-medium text-indigo-600 transition hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-900/30"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="rounded-md border border-transparent px-2 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-900/30"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

