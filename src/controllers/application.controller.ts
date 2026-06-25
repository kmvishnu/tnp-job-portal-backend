import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import * as applicationService from '../services/application.service';
import prisma from '../config/db';

export const applyForJob = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.id) {
      throw new AppError('Unauthorized: Authentication required', 401);
    }

    if (req.user.role !== 'USER') {
      throw new AppError('Forbidden: Only users can apply for positions', 403);
    }

    const { jobId } = req.body;
    if (!jobId) {
      throw new AppError('jobId is required in the request body', 400);
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });
    if (!job) {
      throw new AppError('Job posting not found', 404);
    }

    const existing = await applicationService.checkExistingApplication(req.user.id, jobId);
    if (existing) {
      throw new AppError('You have already applied for this position.', 400);
    }
    const application = await applicationService.createApplication(req.user.id, jobId);

    res.status(201).json({
      status: 'success',
      message: 'Application submitted successfully',
      data: { application },
    });
  } catch (error) {
    next(error);
  }
};
