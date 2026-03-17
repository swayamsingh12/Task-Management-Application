
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import taskRoutes from './routes/task.routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';


const app = express();

app.use(express.json());

app.use(cors());


app.get('/', (_req, res) => {
  res.json({ ok: true });
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});


app.use('/auth', authRoutes);

app.use('/tasks', taskRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;