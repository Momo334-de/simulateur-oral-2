import { Router } from 'express';
import { questionController } from '../controllers/question.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createQuestionSchema, updateQuestionSchema, paginationSchema } from '../utils/validation';
import { UserRole } from '../types';

const router = Router();

router.use(authenticate, authorize(UserRole.ADMIN));

router.get('/', (req, res) => {
  req.query.page = req.query.page || '1';
  req.query.limit = req.query.limit || '10';
  return questionController.getAllQuestions(req, res);
});
router.get('/lesson/:lessonId', (req, res) => questionController.getQuestionsByLessonId(req, res));
router.get('/:id', (req, res) => questionController.getQuestionById(req, res));
router.post('/', validate(createQuestionSchema), (req, res) => questionController.createQuestion(req, res));
router.put('/:id', validate(updateQuestionSchema), (req, res) => questionController.updateQuestion(req, res));
router.delete('/:id', (req, res) => questionController.deleteQuestion(req, res));

export default router;
