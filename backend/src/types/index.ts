import { Request } from 'express';

export enum UserRole {
  LEARNER = 'LEARNER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokenPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: AuthTokenPayload;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  level: string;
  domain: string;
  order: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  order: number;
  durationMinutes: number;
  objectives: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum QuestionType {
  MCQ = 'MCQ',
  SHORT_ANSWER = 'SHORT_ANSWER'
}

export interface Question {
  id: string;
  lessonId: string;
  type: QuestionType;
  text: string;
  options?: string[];
  correctAnswer: string | number;
  keywords?: string[];
  points: number;
  explanation?: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum AttemptStatus {
  IN_PROGRESS = 'IN_PROGRESS',
  SUBMITTED = 'SUBMITTED',
  GRADED = 'GRADED'
}

export interface Attempt {
  id: string;
  userId: string;
  examId: string;
  status: AttemptStatus;
  startedAt: Date;
  submittedAt?: Date;
  score?: number;
  maxScore: number;
  answers: AttemptAnswer[];
  evaluationData?: any;
}

export interface AttemptAnswer {
  questionId: string;
  answer: string | number;
  isCorrect?: boolean;
  pointsEarned?: number;
  feedback?: string;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  moduleId?: string;
  lessonIds: string[];
  duration: number;
  passingScore: number;
  isPublished: boolean;
  isMock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProgress {
  userId: string;
  moduleId: string;
  lessonId: string;
  completedAt?: Date;
  timeSpentMinutes: number;
  lastAccessedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: Date;
}

export interface ProgressStats {
  totalModules: number;
  completedModules: number;
  totalLessons: number;
  completedLessons: number;
  completionPercentage: number;
  totalTimeSpent: number;
  averageScore: number;
  totalAttempts: number;
  passedAttempts: number;
  accuracy: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any[];
}
