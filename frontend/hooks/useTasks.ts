"use client";

import {
  createTask,
  deleteTask,
  listTasks,
  toggleTask,
  updateTask
} from "@/services/task.service";
import { Task } from "@/types/task";
import { useState } from "react";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchTasks(nextPage = page) {
    setLoading(true);
    try {
      const data = await listTasks({
        page: nextPage,
        limit: 8,
        search: search || undefined,
        status: status || undefined
      });
      setTasks(data.tasks);
      setPage(data.pagination.page);
      setTotalPages(Math.max(1, data.pagination.totalPages));
    } finally {
      setLoading(false);
    }
  }

  async function addTask(title: string, description: string) {
    await createTask(title, description);
    await fetchTasks(1);
  }

  async function editTask(taskId: string, title: string, description: string) {
    await updateTask(taskId, title, description);
    await fetchTasks();
  }

  async function switchTask(taskId: string) {
    await toggleTask(taskId);
    await fetchTasks();
  }

  async function removeTask(taskId: string) {
    await deleteTask(taskId);
    await fetchTasks();
  }

  return {
    tasks,
    page,
    totalPages,
    search,
    status,
    loading,
    setPage,
    setSearch,
    setStatus,
    fetchTasks,
    addTask,
    editTask,
    switchTask,
    removeTask
  };
}
