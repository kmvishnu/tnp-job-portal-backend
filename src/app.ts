import express, { Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import prisma from './config/db';
import apiRoutes from './routes/index';
import { refresh, logout } from './controllers/auth.controller';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

// Middlewares
const allowedOrigins = [
  'http://localhost:5173',
  'https://nexuscareers.vercel.app'
];
if (process.env.FRONTEND_URL) {
  const url = process.env.FRONTEND_URL.replace(/\/$/, '');
  if (!allowedOrigins.includes(url)) {
    allowedOrigins.push(url);
  }
}

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, '');
      const isAllowed = allowedOrigins.some(o => o.replace(/\/$/, '') === cleanOrigin) || 
                        cleanOrigin.endsWith('.vercel.app');
      
      if (isAllowed) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

app.get('/', async (_req: Request, res: Response) => {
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
app.post('/auth/logout', logout);

app.use('/api', apiRoutes);
app.use('*', (_req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

app.use(errorHandler);

export default app;
