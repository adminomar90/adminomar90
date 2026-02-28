import { Router } from 'express';
import { authorize } from '../../middleware/authorize.js';
import { ROLES } from '../../shared/constants.js';
import { approveTask, createTask, getMyTasks, submitTaskForApproval } from './task.controller.js';

const router = Router();

router.post('/', authorize(ROLES.CEO, ROLES.CFO, ROLES.PROJECT_MANAGER, ROLES.PM_ASSISTANT, ROLES.TEAM_LEAD), createTask);
router.get('/mine', getMyTasks);
router.patch('/:id/submit', authorize(ROLES.TECHNICIAN, ROLES.TEAM_LEAD), submitTaskForApproval);
router.patch('/:id/approve', authorize(ROLES.PROJECT_MANAGER, ROLES.PM_ASSISTANT, ROLES.TEAM_LEAD), approveTask);

export default router;
