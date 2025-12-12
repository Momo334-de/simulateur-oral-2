import { z } from 'zod';
import { UserRole, QuestionType } from '../types';

export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.nativeEnum(UserRole).optional().default(UserRole.LEARNER)
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required')
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required')
});

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  email: z.string().email('Invalid email format').optional()
});

export const createModuleSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  level: z.string().min(1, 'Level is required'),
  domain: z.string().min(1, 'Domain is required'),
  order: z.number().int().nonnegative().optional().default(0),
  isPublished: z.boolean().optional().default(false)
});

export const updateModuleSchema = createModuleSchema.partial();

export const createLessonSchema = z.object({
  moduleId: z.string().min(1, 'Module ID is required'),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  order: z.number().int().nonnegative().optional().default(0),
  durationMinutes: z.number().int().positive('Duration must be positive'),
  objectives: z.array(z.string()).optional().default([]),
  isPublished: z.boolean().optional().default(false)
});

export const updateLessonSchema = createLessonSchema.partial();

export const createQuestionSchema = z.object({
  lessonId: z.string().min(1, 'Lesson ID is required'),
  type: z.nativeEnum(QuestionType),
  text: z.string().min(5, 'Question text must be at least 5 characters'),
  options: z.array(z.string()).optional(),
  correctAnswer: z.union([z.string(), z.number()]),
  keywords: z.array(z.string()).optional(),
  points: z.number().positive('Points must be positive'),
  explanation: z.string().optional()
}).refine(
  data => {
    if (data.type === QuestionType.MCQ) {
      return data.options && data.options.length >= 2;
    }
    return true;
  },
  {
    message: 'MCQ questions must have at least 2 options'
  }
);

export const updateQuestionSchema = createQuestionSchema.partial();

export const createExamSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  moduleId: z.string().optional(),
  lessonIds: z.array(z.string()).min(1, 'At least one lesson is required'),
  duration: z.number().int().positive('Duration must be positive'),
  passingScore: z.number().min(0).max(100, 'Passing score must be between 0 and 100'),
  isPublished: z.boolean().optional().default(false),
  isMock: z.boolean().optional().default(false)
});

export const updateExamSchema = createExamSchema.partial();

export const startAttemptSchema = z.object({
  examId: z.string().min(1, 'Exam ID is required')
});

export const saveAnswerSchema = z.object({
  attemptId: z.string().min(1, 'Attempt ID is required'),
  questionId: z.string().min(1, 'Question ID is required'),
  answer: z.union([z.string(), z.number()])
});

export const submitAttemptSchema = z.object({
  attemptId: z.string().min(1, 'Attempt ID is required')
});

export const paginationSchema = z.object({
  page: z.preprocess(
    (val) => (val === undefined || val === '' ? '1' : val),
    z.string().transform(val => Math.max(1, parseInt(val, 10) || 1))
  ),
  limit: z.preprocess(
    (val) => (val === undefined || val === '' ? '10' : val),
    z.string().transform(val => Math.min(Math.max(1, parseInt(val, 10) || 10), 100))
  ),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc')
});
