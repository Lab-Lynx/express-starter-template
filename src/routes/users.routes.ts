import { Router } from 'express';
import * as usersController from '../controllers/users.controller';
import { requireAuth } from '../middleware/require-auth';
import { asyncHandler } from '../utils/async-handler';

const router = Router();

router.get('/me', requireAuth, asyncHandler(usersController.me));

export default router;
