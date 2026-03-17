"use client";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { Task } from "@/types/task";
import { useState } from "react";

interface TaskCardProps {
  task: Task;
  onToggle: (taskId: string) => Promise<void>;
  onDelete: (taskId: string) => Promise<void>;
  onUpdate: (taskId: string, title: string, description: string) => Promise<void>;
}

export default function TaskCard({ task, onToggle, onDelete, onUpdate }: TaskCardProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");

  async function saveChanges() {
    await onUpdate(task.id, title, description);
    setEditing(false);
  }

  return (
    <Card>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="space-y-2">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              <Textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          ) : (
            <>
              <h3 className="truncate text-base font-bold text-slate-900">{task.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{task.description || "No description"}</p>
            </>
          )}
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            task.status ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
          }`}
        >
          {task.status ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => onToggle(task.id)}>
          Toggle
        </Button>
        {editing ? (
          <Button variant="secondary" onClick={saveChanges}>
            Save
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setEditing(true)}>
            Edit
          </Button>
        )}
        <Button variant="danger" onClick={() => onDelete(task.id)}>
          Delete
        </Button>
      </div>
    </Card>
  );
}
