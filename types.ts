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
  score: number; // sur 4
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
  finalScore: number; // sur 20
  generalComment: string;
}

export enum AppMode {
  STRICT = 'STRICT',
  COACH = 'COACH'
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type QuestionType = 'mcq' | 'essay';

export interface RubricCriterion {
  name: string;
  maxScore: number;
  description: string;
}