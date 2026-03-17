import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import * as taskController from '../controllers/task.controller';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// All task routes require valid JWT - user only sees their own tasks
router.use(requireAuth);

router.get('/', asyncHandler(taskController.listTasks));
router.post('/', asyncHandler(taskController.createTask));
router.get('/:id', asyncHandler(taskController.getTask));
router.patch('/:id', asyncHandler(taskController.updateTask));
router.delete('/:id', asyncHandler(taskController.deleteTask));
router.patch('/:id/toggle', asyncHandler(taskController.toggleTask));

export default router;
