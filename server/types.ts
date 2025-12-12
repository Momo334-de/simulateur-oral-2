export type AIProvider = 'gemini' | 'openai';

export interface ExplanationRequest {
  module: string;
  lesson: string;
  question: string;
  context?: string;
}

export interface ExplanationResponse {
  explanation: string;
  examples?: string[];
  relatedConcepts?: string[];
}

export type QuestionType = 'mcq' | 'essay';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface QuestionGenerationRequest {
  module: string;
  lesson: string;
  difficulty: DifficultyLevel;
  type: QuestionType;
  count?: number;
}

export interface MCQOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface MCQQuestion {
  id: string;
  type: 'mcq';
  question: string;
  options: MCQOption[];
  explanation: string;
}

export interface EssayQuestion {
  id: string;
  type: 'essay';
  question: string;
  rubric: RubricCriterion[];
  expectedPoints?: string[];
}

export interface RubricCriterion {
  name: string;
  maxScore: number;
  description: string;
}

export type GeneratedQuestion = MCQQuestion | EssayQuestion;

export interface QuestionGenerationResponse {
  questions: GeneratedQuestion[];
  metadata: {
    module: string;
    lesson: string;
    difficulty: DifficultyLevel;
    generatedAt: string;
  };
}

export interface EssayScoringRequest {
  essay: string;
  question: string;
  rubric: RubricCriterion[];
  context?: string;
}

export interface EssayScore {
  criterionName: string;
  score: number;
  maxScore: number;
  feedback: string;
}

export interface EssayScoringResponse {
  scores: EssayScore[];
  totalScore: number;
  maxTotalScore: number;
  overallFeedback: string;
  suggestions: string[];
}

export interface AIServiceConfig {
  provider: AIProvider;
  apiKey: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface APIError {
  status: number;
  message: string;
  error?: string;
}
