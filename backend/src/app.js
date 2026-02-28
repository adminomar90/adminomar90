import express from 'express';
import cors from 'cors';
import taskRoutes from './modules/tasks/task.routes.js';
import reportRoutes from './modules/reports/report.routes.js';
import { mockAuth } from './middleware/auth.mock.js';

export const app = express();

app.use(cors());
app.use(express.json());
app.use(mockAuth);

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'delta-plus-gamification' }));
app.use('/api/tasks', taskRoutes);
app.use('/api/reports', reportRoutes);
