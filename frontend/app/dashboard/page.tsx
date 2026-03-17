"use client";

import EmptyState from "@/components/common/EmptyState";
import Loader from "@/components/common/Loader";
import Toast from "@/components/common/Toast";
import Navbar from "@/components/layout/Navbar";
import Pagination from "@/components/task/Pagination";
import TaskCard from "@/components/task/TaskCard";
import TaskFilters from "@/components/task/TaskFilters";
import TaskForm from "@/components/task/TaskForm";
import { useAuth } from "@/hooks/useAuth";
import { useTasks } from "@/hooks/useTasks";
import { useEffect, useState } from "react";

type ToastState = { message: string; type: "success" | "error" } | null;

export default function DashboardPage() {
  const { logout, requireAuth } = useAuth();
  const {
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
  } = useTasks();
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    if (!requireAuth()) return;
    void fetchTasks(1);
  }, []);

  async function withToast(
    action: () => Promise<void>,
    successMessage: string,
    errorMessage: string
  ) {
    try {
      await action();
      setToast({ message: successMessage, type: "success" });
    } catch (err: any) {
      const message = err?.response?.data?.error ?? errorMessage;
      setToast({ message, type: "error" });
    } finally {
      setTimeout(() => setToast(null), 2000);
    }
  }

  async function handleFilterSearch() {
    setPage(1);
    await fetchTasks(1);
  }

  return (
    <div className="min-h-screen">
      <Navbar onLogout={logout} />

      <main className="mx-auto w-full max-w-6xl space-y-4 px-4 py-6">
        {toast ? <Toast message={toast.message} type={toast.type} /> : null}

        <TaskForm
          onCreate={(title, description) =>
            withToast(() => addTask(title, description), "Task created", "Failed to create task")
          }
        />

        <TaskFilters
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
        />

        <div className="flex justify-end">
          <button
            onClick={handleFilterSearch}
            className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
          >
            Apply Filters
          </button>
        </div>

        {loading ? <Loader text="Loading tasks..." /> : null}

        {!loading && tasks.length === 0 ? <EmptyState text="No tasks found." /> : null}

        <section className="grid gap-4 md:grid-cols-2">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={(taskId) =>
                withToast(() => switchTask(taskId), "Task updated", "Failed to update task")
              }
              onDelete={(taskId) =>
                withToast(() => removeTask(taskId), "Task deleted", "Failed to delete task")
              }
              onUpdate={(taskId, title, description) =>
                withToast(
                  () => editTask(taskId, title, description),
                  "Task updated",
                  "Failed to update task"
                )
              }
            />
          ))}
        </section>

        <Pagination
          page={page}
          totalPages={totalPages}
          onPrevious={() => {
            const nextPage = Math.max(1, page - 1);
            void fetchTasks(nextPage);
          }}
          onNext={() => {
            const nextPage = Math.min(totalPages, page + 1);
            void fetchTasks(nextPage);
          }}
        />
      </main>
    </div>
  );
}
