import { Router } from 'express';
import { examController } from '../controllers/exam.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { 
  createExamSchema, 
  updateExamSchema, 
  startAttemptSchema, 
  saveAnswerSchema, 
  submitAttemptSchema,
  paginationSchema 
} from '../utils/validation';
import { UserRole } from '../types';

const router = Router();

router.get('/', authenticate, (req, res) => {
  req.query.page = req.query.page || '1';
  req.query.limit = req.query.limit || '10';
  return examController.getExams(req, res);
});
router.get('/:id', authenticate, (req, res) => examController.getExamById(req, res));

router.post('/', authenticate, authorize(UserRole.ADMIN), validate(createExamSchema), (req, res) => 
  examController.createExam(req, res)
);
router.put('/:id', authenticate, authorize(UserRole.ADMIN), validate(updateExamSchema), (req, res) => 
  examController.updateExam(req, res)
);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), (req, res) => 
  examController.deleteExam(req, res)
);

router.post('/attempts/start', authenticate, validate(startAttemptSchema), (req, res) => 
  examController.startAttempt(req, res)
);
router.post('/attempts/save-answer', authenticate, validate(saveAnswerSchema), (req, res) => 
  examController.saveAnswer(req, res)
);
router.post('/attempts/submit', authenticate, validate(submitAttemptSchema), (req, res) => 
  examController.submitAttempt(req, res)
);
router.get('/attempts/my-attempts', authenticate, (req, res) => {
  req.query.page = req.query.page || '1';
  req.query.limit = req.query.limit || '10';
  return examController.getUserAttempts(req, res);
});
router.get('/attempts/:id', authenticate, (req, res) => examController.getAttemptById(req, res));

export default router;
