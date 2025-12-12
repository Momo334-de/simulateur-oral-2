import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import type { User, Module, Lesson, TestAttempt, Enrollment, Notification, AnalyticsData, Message } from '../types';

const BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:3000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for auth token
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          window.location.href = '/auth';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const { data } = await this.client.post('/auth/login', { email, password });
    return data;
  }

  async register(email: string, password: string, firstName: string, lastName: string): Promise<{ user: User; token: string }> {
    const { data } = await this.client.post('/auth/register', { email, password, firstName, lastName });
    return data;
  }

  async getCurrentUser(): Promise<User> {
    const { data } = await this.client.get('/auth/me');
    return data;
  }

  // Module endpoints
  async getModules(): Promise<Module[]> {
    const { data } = await this.client.get('/modules');
    return data;
  }

  async getModule(id: string): Promise<Module> {
    const { data } = await this.client.get(`/modules/${id}`);
    return data;
  }

  async enrollModule(moduleId: string): Promise<Enrollment> {
    const { data } = await this.client.post(`/modules/${moduleId}/enroll`);
    return data;
  }

  // Lesson endpoints
  async getLesson(moduleId: string, lessonId: string): Promise<Lesson> {
    const { data } = await this.client.get(`/modules/${moduleId}/lessons/${lessonId}`);
    return data;
  }

  async markLessonComplete(moduleId: string, lessonId: string): Promise<void> {
    await this.client.post(`/modules/${moduleId}/lessons/${lessonId}/complete`);
  }

  // Test endpoints
  async startTest(moduleId: string, lessonId?: string): Promise<TestAttempt> {
    const { data } = await this.client.post('/tests/start', { moduleId, lessonId });
    return data;
  }

  async submitTest(attemptId: string, answers: Record<string, string | string[]>): Promise<TestAttempt> {
    const { data } = await this.client.post(`/tests/${attemptId}/submit`, { answers });
    return data;
  }

  async getTestAttempt(attemptId: string): Promise<TestAttempt> {
    const { data } = await this.client.get(`/tests/${attemptId}`);
    return data;
  }

  // Enrollment endpoints
  async getEnrollments(): Promise<Enrollment[]> {
    const { data } = await this.client.get('/enrollments');
    return data;
  }

  // Notification endpoints
  async getNotifications(): Promise<Notification[]> {
    const { data } = await this.client.get('/notifications');
    return data;
  }

  async markNotificationRead(notificationId: string): Promise<void> {
    await this.client.patch(`/notifications/${notificationId}/read`);
  }

  async markAllNotificationsRead(): Promise<void> {
    await this.client.patch('/notifications/read-all');
  }

  // Analytics endpoints
  async getAnalytics(): Promise<AnalyticsData> {
    const { data } = await this.client.get('/analytics');
    return data;
  }

  // Admin endpoints
  async createModule(module: Omit<Module, 'id' | 'completionRate' | 'enrolled'>): Promise<Module> {
    const { data } = await this.client.post('/admin/modules', module);
    return data;
  }

  async updateModule(id: string, module: Partial<Module>): Promise<Module> {
    const { data } = await this.client.patch(`/admin/modules/${id}`, module);
    return data;
  }

  async deleteModule(id: string): Promise<void> {
    await this.client.delete(`/admin/modules/${id}`);
  }

  async createLesson(moduleId: string, lesson: Omit<Lesson, 'id' | 'completed'>): Promise<Lesson> {
    const { data } = await this.client.post(`/admin/modules/${moduleId}/lessons`, lesson);
    return data;
  }

  async updateLesson(moduleId: string, lessonId: string, lesson: Partial<Lesson>): Promise<Lesson> {
    const { data } = await this.client.patch(`/admin/modules/${moduleId}/lessons/${lessonId}`, lesson);
    return data;
  }

  async deleteLesson(moduleId: string, lessonId: string): Promise<void> {
    await this.client.delete(`/admin/modules/${moduleId}/lessons/${lessonId}`);
  }

  // AI Assistant
  async sendAssistantMessage(message: string, context?: string): Promise<Message> {
    const { data } = await this.client.post('/ai/chat', { message, context });
    return data;
  }
}

export const apiClient = new ApiClient();
