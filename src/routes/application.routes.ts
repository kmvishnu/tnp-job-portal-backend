import { Router } from 'express';
import { applyForJob } from '../controllers/application.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', authenticateToken, applyForJob);

export default router;
