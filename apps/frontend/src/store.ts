import { create } from 'zustand';
import { Phase, Topic, AppMode, LessonPlan, EvaluationReport, Message } from './types';

interface AppState {
  currentPhase: Phase;
  mode: AppMode;
  currentTopic: Topic | null;
  lessonPlan: LessonPlan;
  chatHistory: Message[];
  evaluation: EvaluationReport | null;
  
  // Actions
  setPhase: (phase: Phase) => void;
  setMode: (mode: AppMode) => void;
  setTopic: (topic: Topic) => void;
  updateLessonPlan: (plan: Partial<LessonPlan>) => void;
  addMessage: (message: Message) => void;
  setEvaluation: (report: EvaluationReport) => void;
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
  resetSimulation: () => set({
    currentPhase: 'dashboard',
    currentTopic: null,
    lessonPlan: { objectives: '', prerequisites: '', didacticTools: '', plan: '' },
    chatHistory: [],
    evaluation: null
  })
}));