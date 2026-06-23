import { Request, Response, NextFunction } from 'express';
import * as jobService from '../services/job.service';

export const createJob = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.id) {
      res.status(401).json({
        status: 'error',
        message: 'Unauthorized: Authentication required',
      });
      return;
    }

    const job = await jobService.createJob(req.body, req.user.id);
    res.status(201).json({
      status: 'success',
      message: 'Job posted successfully',
      data: { job },
    });
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const job = await jobService.updateJob(id, req.body);
    res.status(200).json({
      status: 'success',
      message: 'Job updated successfully',
      data: { job },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    await jobService.deleteJob(id);
    res.status(200).json({
      status: 'success',
      message: 'Job deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getJobs = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await jobService.getJobs(req.query);
    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
