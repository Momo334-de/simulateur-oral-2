import { Router } from 'express';
import { lessonController } from '../controllers/lesson.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createLessonSchema, updateLessonSchema } from '../utils/validation';
import { UserRole } from '../types';
import { z } from 'zod';

const router = Router();

const recordProgressSchema = z.object({
  timeSpentMinutes: z.number().nonnegative(),
  completed: z.boolean()
});

router.get('/:id', authenticate, (req, res) => lessonController.getLessonById(req, res));

router.post('/', authenticate, authorize(UserRole.ADMIN), validate(createLessonSchema), (req, res) => 
  lessonController.createLesson(req, res)
);
router.put('/:id', authenticate, authorize(UserRole.ADMIN), validate(updateLessonSchema), (req, res) => 
  lessonController.updateLesson(req, res)
);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), (req, res) => 
  lessonController.deleteLesson(req, res)
);

router.post('/:lessonId/progress', authenticate, validate(recordProgressSchema), (req, res) => 
  lessonController.recordProgress(req, res)
);

export default router;
