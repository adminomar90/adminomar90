import { Router } from 'express';
import { authorize } from '../../middleware/authorize.js';
import { ROLES } from '../../shared/constants.js';
import { exportExecutivePdf, exportLeaderboardExcel } from './report.controller.js';

const router = Router();

router.get('/leaderboard.xlsx', authorize(ROLES.CEO, ROLES.CFO, ROLES.PROJECT_MANAGER), exportLeaderboardExcel);
router.get('/executive.pdf', authorize(ROLES.CEO, ROLES.CFO), exportExecutivePdf);

export default router;
