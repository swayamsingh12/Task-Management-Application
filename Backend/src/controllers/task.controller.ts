import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { validateCreateTask, validateUpdateTask } from '../validators/task.validator';



/**
 * GET /tasks - list tasks for the logged-in user (pagination/filter/search in Step 8)
 */
export async function listTasks(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
  const status = req.query.status;
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';

  const where: { userId: string; status?: boolean; title?: { contains: string } } = { userId };
  if (status === 'true') where.status = true;
  if (status === 'false') where.status = false;
  if (search) where.title = { contains: search };

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.task.count({ where }),
  ]);

  res.json({
    tasks,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

/**
 * POST /tasks - create a task for the logged-in user
 */
export async function createTask(req: AuthRequest, res: Response): Promise<void> {
  const validation = validateCreateTask(req.body);
  if (validation.error) {
    res.status(400).json({ error: validation.error });
    return;
  }
  const { title, description } = validation.data!;
  const userId = req.userId!;

  // Prevent duplicate task titles for the same user.
  const existingTask = await prisma.task.findFirst({
    where: { userId, title },
  });
  if (existingTask) {
    res.status(409).json({ error: 'this title task are already exisit' });
    return;
  }

  const task = await prisma.task.create({
    data: { title, description: description ?? null, userId },
  });
  res.status(201).json(task);
}

// Express params can be string | string[]; we need a single string for Prisma
function getParamId(params: { id?: string | string[] }): string {
  const id = params.id;
  return Array.isArray(id) ? id[0] ?? '' : id ?? '';
}

/**
 * GET /tasks/:id - get one task (only if it belongs to the user)
 */
export async function getTask(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const id = getParamId(req.params);

  const task = await prisma.task.findFirst({ where: { id, userId } });
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
}

/**
 * PATCH /tasks/:id - update task (only if it belongs to the user)
 */
export async function updateTask(req: AuthRequest, res: Response): Promise<void> {
  const validation = validateUpdateTask(req.body);
  if (validation.error) {
    res.status(400).json({ error: validation.error });
    return;
  }
  const userId = req.userId!;
  const id = getParamId(req.params);

  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }

  const task = await prisma.task.update({
    where: { id },
    data: validation.data!,
  });
  res.json(task);
}

/**
 * DELETE /tasks/:id - delete task (only if it belongs to the user)
 */
export async function deleteTask(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const id = getParamId(req.params);

  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }

  await prisma.task.delete({ where: { id } });
  res.status(204).send();
}

/**
 * PATCH /tasks/:id/toggle - flip task status (complete <-> incomplete)
 */
export async function toggleTask(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const id = getParamId(req.params);

  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }

  const task = await prisma.task.update({
    where: { id },
    data: { status: !existing.status },
  });
  res.json(task);
}
