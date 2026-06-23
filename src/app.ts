import express, { Request, Response } from 'express';
import cors from 'cors';
import prisma from './config/db';
import apiRoutes from './routes/index';
import { refresh } from './controllers/auth.controller';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', async (_req: Request, res: Response) => {
  try {
    const userCount = await prisma.user.count();
    res.status(200).json({
      status: 'success',
      message: 'Server is healthy and database is connected.',
      data: {
        users: userCount
      }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Server is running, but database connection failed.',
      error: error.message || error
    });
  }
});

app.post('/auth/refresh', refresh);

app.use('/api', apiRoutes);
app.use('*', (_req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

app.use(errorHandler);

export default app;
