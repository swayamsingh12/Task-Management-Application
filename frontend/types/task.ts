export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskListResponse {
  tasks: Task[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
