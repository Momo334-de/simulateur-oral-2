import { create } from 'zustand';
import { Phase, Topic, AppMode, LessonPlan, EvaluationReport, Message } from './types';

interface GeneratedQuestion {
  id: string;
  type: 'mcq' | 'essay';
  question: string;
  [key: string]: any;
}

interface AppState {
  currentPhase: Phase;
  mode: AppMode;
  currentTopic: Topic | null;
  lessonPlan: LessonPlan;
  chatHistory: Message[];
  evaluation: EvaluationReport | null;
  generatedQuestions: GeneratedQuestion[];
  aiExplanations: Record<string, string>;
  essayFeedback: Record<string, any>;
  
  // Actions
  setPhase: (phase: Phase) => void;
  setMode: (mode: AppMode) => void;
  setTopic: (topic: Topic) => void;
  updateLessonPlan: (plan: Partial<LessonPlan>) => void;
  addMessage: (message: Message) => void;
  setEvaluation: (report: EvaluationReport) => void;
  setGeneratedQuestions: (questions: GeneratedQuestion[]) => void;
  setAIExplanation: (key: string, explanation: string) => void;
  setEssayFeedback: (essayId: string, feedback: any) => void;
  resetSimulation: () => void;
}

export const useStore = create<AppState>((set) => ({
  currentPhase: 'dashboard',
  mode: AppMode.STRICT,
  currentTopic: null,
  lessonPlan: {
    objectives: '',
    prerequisites: '',
    didacticTools: '',
    plan: ''
  },
  chatHistory: [],
  evaluation: null,
  generatedQuestions: [],
  aiExplanations: {},
  essayFeedback: {},

  setPhase: (phase) => set({ currentPhase: phase }),
  setMode: (mode) => set({ mode }),
  setTopic: (topic) => set({ currentTopic: topic }),
  updateLessonPlan: (updates) => set((state) => ({ 
    lessonPlan: { ...state.lessonPlan, ...updates } 
  })),
  addMessage: (message) => set((state) => ({ 
    chatHistory: [...state.chatHistory, message] 
  })),
  setEvaluation: (report) => set({ evaluation: report }),
  setGeneratedQuestions: (questions) => set({ generatedQuestions: questions }),
  setAIExplanation: (key, explanation) => set((state) => ({
    aiExplanations: { ...state.aiExplanations, [key]: explanation }
  })),
  setEssayFeedback: (essayId, feedback) => set((state) => ({
    essayFeedback: { ...state.essayFeedback, [essayId]: feedback }
  })),
  resetSimulation: () => set({
    currentPhase: 'dashboard',
    currentTopic: null,
    lessonPlan: { objectives: '', prerequisites: '', didacticTools: '', plan: '' },
    chatHistory: [],
    evaluation: null,
    generatedQuestions: [],
    aiExplanations: {},
    essayFeedback: {}
  })
}));