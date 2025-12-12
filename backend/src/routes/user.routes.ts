import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { updateProfileSchema } from '../utils/validation';

const router = Router();

router.use(authenticate);

router.get('/profile', (req, res) => userController.getProfile(req, res));
router.put('/profile', validate(updateProfileSchema), (req, res) => userController.updateProfile(req, res));
router.get('/progress', (req, res) => userController.getProgressStats(req, res));
router.get('/notifications', (req, res) => userController.getNotifications(req, res));
router.patch('/notifications/:id/read', (req, res) => userController.markNotificationAsRead(req, res));

export default router;
