// Legacy SVT simulator types
export type Phase = 'dashboard' | 'draw' | 'preparation' | 'presentation' | 'interview' | 'evaluation';

export interface Topic {
  id: string;
  level: '1AC' | '2AC' | '3AC';
  title: string;
  domain: 'Biologie' | 'Géologie';
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface LessonPlan {
  objectives: string;
  prerequisites: string;
  didacticTools: string;
  plan: string;
}

export interface EvaluationItem {
  category: string;
  score: number;
  feedback: string;
}

export interface EvaluationReport {
  presentation: {
    contextualization: EvaluationItem;
    scientificAccuracy: EvaluationItem;
    didacticApproach: EvaluationItem;
    timeManagement: EvaluationItem;
  };
  softSkills: {
    communication: EvaluationItem;
    language: EvaluationItem;
    posture: EvaluationItem;
    interaction: EvaluationItem;
  };
  finalScore: number;
  generalComment: string;
}

export enum AppMode {
  STRICT = 'STRICT',
  COACH = 'COACH'
}

// New Learning Platform Types

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'learner' | 'admin' | 'instructor';
  proficiencyLevel: number; // 0-100
  createdAt: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: number; // minutes
  lessonsCount: number;
  completionRate: number; // 0-100
  enrolled: boolean;
  tags: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  order: number;
  duration: number; // minutes
  theory: string; // Markdown content
  resources: Resource[];
  completed: boolean;
  questions: Question[];
}

export interface Resource {
  id: string;
  type: 'video' | 'pdf' | 'link' | 'image';
  title: string;
  url: string;
  thumbnail?: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'short-answer' | 'essay';
  question: string;
  points: number;
  options?: QuestionOption[]; // For MCQ
  correctAnswer?: string | string[]; // For MCQ (option IDs)
  sampleAnswer?: string; // For essay/short-answer
  explanation?: string;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface TestAttempt {
  id: string;
  moduleId: string;
  lessonId?: string;
  startedAt: string;
  submittedAt?: string;
  questions: Question[];
  answers: Record<string, string | string[]>; // questionId -> answer
  score?: number;
  totalPoints?: number;
  status: 'in-progress' | 'completed' | 'graded';
}

export interface Enrollment {
  id: string;
  moduleId: string;
  enrolledAt: string;
  progress: number; // 0-100
  completedLessons: string[];
  currentLessonId?: string;
}

export interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'achievement';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface AIAssistant {
  enabled: boolean;
  conversationId?: string;
  messages: Message[];
  context?: string;
}

export interface AnalyticsData {
  totalStudyTime: number; // minutes
  completedModules: number;
  averageScore: number;
  currentStreak: number; // days
  scoreHistory: Array<{ date: string; score: number }>;
  moduleProgress: Array<{ moduleId: string; progress: number }>;
  weakAreas: Array<{ topic: string; score: number }>;
}
