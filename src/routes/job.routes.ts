import { Router } from 'express';
import { createJob, updateJob, deleteJob, getJobs } from '../controllers/job.controller';
import { authenticateToken, roleCheck } from '../middlewares/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.get('/', getJobs);

router.post('/', authenticateToken, roleCheck(Role.ADMIN), createJob);
router.put('/:id', authenticateToken, roleCheck(Role.ADMIN), updateJob);
router.delete('/:id', authenticateToken, roleCheck(Role.ADMIN), deleteJob);

export default router;
