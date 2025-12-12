import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type {
  User,
  Module,
  Lesson,
  TestAttempt,
  Enrollment,
  Notification,
  AIAssistant,
  AnalyticsData,
} from '../types';
import { apiClient } from '../lib/apiClient';

interface AppState {
  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Learning state
  modules: Module[];
  enrollments: Enrollment[];
  currentLesson: Lesson | null;
  activeTestAttempt: TestAttempt | null;

  // Notifications
  notifications: Notification[];
  unreadCount: number;

  // AI Assistant
  aiAssistant: AIAssistant;

  // Analytics
  analytics: AnalyticsData | null;

  // Auth actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
  logout: () => void;
  hydrate: () => Promise<void>;

  // Module actions
  fetchModules: () => Promise<void>;
  enrollInModule: (moduleId: string) => Promise<void>;

  // Lesson actions
  fetchLesson: (moduleId: string, lessonId: string) => Promise<void>;
  markLessonComplete: (moduleId: string, lessonId: string) => Promise<void>;

  // Test actions
  startTest: (moduleId: string, lessonId?: string) => Promise<void>;
  submitTest: (answers: Record<string, string | string[]>) => Promise<void>;

  // Notification actions
  fetchNotifications: () => Promise<void>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;

  // Analytics actions
  fetchAnalytics: () => Promise<void>;

  // AI Assistant actions
  sendAIMessage: (message: string, context?: string) => Promise<void>;
  toggleAIAssistant: () => void;
  clearAIHistory: () => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      modules: [],
      enrollments: [],
      currentLesson: null,
      activeTestAttempt: null,
      notifications: [],
      unreadCount: 0,
      aiAssistant: {
        enabled: false,
        messages: [],
      },
      analytics: null,

      // Auth actions
      setUser: (user) =>
        set({ user, isAuthenticated: !!user }),

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const { user, token } = await apiClient.login(email, password);
          localStorage.setItem('authToken', token);
          set({ user, isAuthenticated: true });
          await get().hydrate();
        } catch (error) {
          console.error('Login failed:', error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      register: async (email, password, firstName, lastName) => {
        set({ isLoading: true });
        try {
          const { user, token } = await apiClient.register(email, password, firstName, lastName);
          localStorage.setItem('authToken', token);
          set({ user, isAuthenticated: true });
          await get().hydrate();
        } catch (error) {
          console.error('Registration failed:', error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: () => {
        localStorage.removeItem('authToken');
        set({
          user: null,
          isAuthenticated: false,
          modules: [],
          enrollments: [],
          currentLesson: null,
          activeTestAttempt: null,
          notifications: [],
          unreadCount: 0,
          analytics: null,
        });
      },

      hydrate: async () => {
        set({ isLoading: true });
        try {
          const [user, modules, enrollments, notifications] = await Promise.all([
            apiClient.getCurrentUser(),
            apiClient.getModules(),
            apiClient.getEnrollments(),
            apiClient.getNotifications(),
          ]);

          set({
            user,
            isAuthenticated: true,
            modules,
            enrollments,
            notifications,
            unreadCount: notifications.filter((n) => !n.read).length,
          });
        } catch (error) {
          console.error('Hydration failed:', error);
          get().logout();
        } finally {
          set({ isLoading: false });
        }
      },

      // Module actions
      fetchModules: async () => {
        try {
          const modules = await apiClient.getModules();
          set({ modules });
        } catch (error) {
          console.error('Failed to fetch modules:', error);
        }
      },

      enrollInModule: async (moduleId) => {
        try {
          const enrollment = await apiClient.enrollModule(moduleId);
          set((state) => ({
            enrollments: [...state.enrollments, enrollment],
            modules: state.modules.map((m) =>
              m.id === moduleId ? { ...m, enrolled: true } : m
            ),
          }));
        } catch (error) {
          console.error('Failed to enroll in module:', error);
          throw error;
        }
      },

      // Lesson actions
      fetchLesson: async (moduleId, lessonId) => {
        try {
          const lesson = await apiClient.getLesson(moduleId, lessonId);
          set({ currentLesson: lesson });
        } catch (error) {
          console.error('Failed to fetch lesson:', error);
        }
      },

      markLessonComplete: async (moduleId, lessonId) => {
        try {
          await apiClient.markLessonComplete(moduleId, lessonId);
          set((state) => ({
            enrollments: state.enrollments.map((e) =>
              e.moduleId === moduleId
                ? {
                    ...e,
                    completedLessons: [...e.completedLessons, lessonId],
                    progress: Math.min(
                      100,
                      ((e.completedLessons.length + 1) /
                        (state.modules.find((m) => m.id === moduleId)?.lessonsCount || 1)) *
                        100
                    ),
                  }
                : e
            ),
            currentLesson: state.currentLesson
              ? { ...state.currentLesson, completed: true }
              : null,
          }));
        } catch (error) {
          console.error('Failed to mark lesson complete:', error);
          throw error;
        }
      },

      // Test actions
      startTest: async (moduleId, lessonId) => {
        try {
          const attempt = await apiClient.startTest(moduleId, lessonId);
          set({ activeTestAttempt: attempt });
        } catch (error) {
          console.error('Failed to start test:', error);
          throw error;
        }
      },

      submitTest: async (answers) => {
        const { activeTestAttempt } = get();
        if (!activeTestAttempt) return;

        try {
          const result = await apiClient.submitTest(activeTestAttempt.id, answers);
          set({ activeTestAttempt: result });
        } catch (error) {
          console.error('Failed to submit test:', error);
          throw error;
        }
      },

      // Notification actions
      fetchNotifications: async () => {
        try {
          const notifications = await apiClient.getNotifications();
          set({
            notifications,
            unreadCount: notifications.filter((n) => !n.read).length,
          });
        } catch (error) {
          console.error('Failed to fetch notifications:', error);
        }
      },

      markNotificationRead: async (notificationId) => {
        try {
          await apiClient.markNotificationRead(notificationId);
          set((state) => ({
            notifications: state.notifications.map((n) =>
              n.id === notificationId ? { ...n, read: true } : n
            ),
            unreadCount: Math.max(0, state.unreadCount - 1),
          }));
        } catch (error) {
          console.error('Failed to mark notification read:', error);
        }
      },

      markAllNotificationsRead: async () => {
        try {
          await apiClient.markAllNotificationsRead();
          set((state) => ({
            notifications: state.notifications.map((n) => ({ ...n, read: true })),
            unreadCount: 0,
          }));
        } catch (error) {
          console.error('Failed to mark all notifications read:', error);
        }
      },

      // Analytics actions
      fetchAnalytics: async () => {
        try {
          const analytics = await apiClient.getAnalytics();
          set({ analytics });
        } catch (error) {
          console.error('Failed to fetch analytics:', error);
        }
      },

      // AI Assistant actions
      sendAIMessage: async (message, context) => {
        try {
          const response = await apiClient.sendAssistantMessage(message, context);
          set((state) => ({
            aiAssistant: {
              ...state.aiAssistant,
              messages: [
                ...state.aiAssistant.messages,
                {
                  id: Date.now().toString(),
                  role: 'user' as const,
                  content: message,
                  timestamp: Date.now(),
                },
                response,
              ],
            },
          }));
        } catch (error) {
          console.error('Failed to send AI message:', error);
          throw error;
        }
      },

      toggleAIAssistant: () =>
        set((state) => ({
          aiAssistant: {
            ...state.aiAssistant,
            enabled: !state.aiAssistant.enabled,
          },
        })),

      clearAIHistory: () =>
        set((state) => ({
          aiAssistant: {
            ...state.aiAssistant,
            messages: [],
          },
        })),
    }),
    { name: 'app-store' }
  )
);

// Selectors
export const selectUser = (state: AppState) => state.user;
export const selectIsAuthenticated = (state: AppState) => state.isAuthenticated;
export const selectModules = (state: AppState) => state.modules;
export const selectEnrollments = (state: AppState) => state.enrollments;
export const selectNotifications = (state: AppState) => state.notifications;
export const selectUnreadCount = (state: AppState) => state.unreadCount;
export const selectAIAssistant = (state: AppState) => state.aiAssistant;
export const selectAnalytics = (state: AppState) => state.analytics;
