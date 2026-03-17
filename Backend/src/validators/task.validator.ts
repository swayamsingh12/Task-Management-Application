

export interface CreateTaskBody {
  title: string;
  description?: string;
}

export interface UpdateTaskBody {
  title?: string;
  description?: string;
  status?: boolean;
}

export function validateCreateTask(body: unknown): { error?: string; data?: CreateTaskBody } {
  if (!body || typeof body !== 'object') {
    return { error: 'Body must be an object' };
  }
  const { title, description } = body as Record<string, unknown>;
  if (typeof title !== 'string' || !title.trim()) {
    return { error: 'Title is required' };
  }
  const desc = typeof description === 'string' ? description : undefined;
  return { data: { title: title.trim(), description: desc } };
}

export function validateUpdateTask(body: unknown): { error?: string; data?: UpdateTaskBody } {
  if (!body || typeof body !== 'object') {
    return { error: 'Body must be an object' };
  }
  const b = body as Record<string, unknown>;
  const data: UpdateTaskBody = {};
  if (typeof b.title === 'string') data.title = b.title.trim();
  if (typeof b.description === 'string') data.description = b.description;
  if (typeof b.status === 'boolean') data.status = b.status;
  if (Object.keys(data).length === 0) {
    return { error: 'Provide at least one field to update: title, description, or status' };
  }
  return { data };
}
