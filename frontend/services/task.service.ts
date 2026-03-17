import { api } from "@/lib/api";
import { TaskListResponse } from "@/types/task";

interface ListTasksParams {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}

export async function listTasks(params: ListTasksParams) {
  const response = await api.get<TaskListResponse>("/tasks", { params });
  return response.data;
}

export async function createTask(title: string, description: string) {
  return api.post("/tasks", { title, description });
}

export async function updateTask(taskId: string, title: string, description: string) {
  return api.patch(`/tasks/${taskId}`, { title, description });
}

export async function toggleTask(taskId: string) {
  return api.patch(`/tasks/${taskId}/toggle`);
}

export async function deleteTask(taskId: string) {
  return api.delete(`/tasks/${taskId}`);
}
