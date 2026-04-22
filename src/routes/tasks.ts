import { Router, Request, Response } from 'express';
import { Task } from '../models/Task';
import { broadcast } from '../ws';

const router = Router();

// GET /api/tasks — fetch all tasks (newest first)
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// POST /api/tasks — create a new task
router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { title } = req.body as { title?: string };

  if (!title || !title.trim()) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  try {
    const task = await Task.create({ title: title.trim() });
    broadcast('task:created', task);
    res.status(201).json(task);
  } catch {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

export default router;
