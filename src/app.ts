import express, { Request, Response } from 'express';
import cors from 'cors';
import prisma from './config/db';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/api/health', async (req: Request, res: Response) => {
  try {
    // Check database connection by querying users count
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

// Fallback route
app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

export default app;
