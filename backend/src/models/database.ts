import { 
  User, Module, Lesson, Question, Exam, Attempt, 
  UserProgress, Notification 
} from '../types';

export class InMemoryDatabase {
  private users: Map<string, User> = new Map();
  private modules: Map<string, Module> = new Map();
  private lessons: Map<string, Lesson> = new Map();
  private questions: Map<string, Question> = new Map();
  private exams: Map<string, Exam> = new Map();
  private attempts: Map<string, Attempt> = new Map();
  private progress: Map<string, UserProgress> = new Map();
  private notifications: Map<string, Notification> = new Map();
  private refreshTokens: Map<string, { userId: string; expiresAt: Date }> = new Map();

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  createUser(user: User): User {
    this.users.set(user.id, user);
    return user;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updated);
    return updated;
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  createModule(module: Module): Module {
    this.modules.set(module.id, module);
    return module;
  }

  getModuleById(id: string): Module | undefined {
    return this.modules.get(id);
  }

  getAllModules(publishedOnly = false): Module[] {
    const modules = Array.from(this.modules.values());
    return publishedOnly ? modules.filter(m => m.isPublished) : modules;
  }

  updateModule(id: string, updates: Partial<Module>): Module | undefined {
    const module = this.modules.get(id);
    if (!module) return undefined;
    const updated = { ...module, ...updates, updatedAt: new Date() };
    this.modules.set(id, updated);
    return updated;
  }

  deleteModule(id: string): boolean {
    return this.modules.delete(id);
  }

  createLesson(lesson: Lesson): Lesson {
    this.lessons.set(lesson.id, lesson);
    return lesson;
  }

  getLessonById(id: string): Lesson | undefined {
    return this.lessons.get(id);
  }

  getLessonsByModuleId(moduleId: string, publishedOnly = false): Lesson[] {
    const lessons = Array.from(this.lessons.values()).filter(l => l.moduleId === moduleId);
    return publishedOnly ? lessons.filter(l => l.isPublished) : lessons;
  }

  getAllLessons(publishedOnly = false): Lesson[] {
    const lessons = Array.from(this.lessons.values());
    return publishedOnly ? lessons.filter(l => l.isPublished) : lessons;
  }

  updateLesson(id: string, updates: Partial<Lesson>): Lesson | undefined {
    const lesson = this.lessons.get(id);
    if (!lesson) return undefined;
    const updated = { ...lesson, ...updates, updatedAt: new Date() };
    this.lessons.set(id, updated);
    return updated;
  }

  deleteLesson(id: string): boolean {
    return this.lessons.delete(id);
  }

  createQuestion(question: Question): Question {
    this.questions.set(question.id, question);
    return question;
  }

  getQuestionById(id: string): Question | undefined {
    return this.questions.get(id);
  }

  getQuestionsByLessonId(lessonId: string): Question[] {
    return Array.from(this.questions.values()).filter(q => q.lessonId === lessonId);
  }

  getAllQuestions(): Question[] {
    return Array.from(this.questions.values());
  }

  updateQuestion(id: string, updates: Partial<Question>): Question | undefined {
    const question = this.questions.get(id);
    if (!question) return undefined;
    const updated = { ...question, ...updates, updatedAt: new Date() };
    this.questions.set(id, updated);
    return updated;
  }

  deleteQuestion(id: string): boolean {
    return this.questions.delete(id);
  }

  createExam(exam: Exam): Exam {
    this.exams.set(exam.id, exam);
    return exam;
  }

  getExamById(id: string): Exam | undefined {
    return this.exams.get(id);
  }

  getAllExams(publishedOnly = false): Exam[] {
    const exams = Array.from(this.exams.values());
    return publishedOnly ? exams.filter(e => e.isPublished) : exams;
  }

  updateExam(id: string, updates: Partial<Exam>): Exam | undefined {
    const exam = this.exams.get(id);
    if (!exam) return undefined;
    const updated = { ...exam, ...updates, updatedAt: new Date() };
    this.exams.set(id, updated);
    return updated;
  }

  deleteExam(id: string): boolean {
    return this.exams.delete(id);
  }

  createAttempt(attempt: Attempt): Attempt {
    this.attempts.set(attempt.id, attempt);
    return attempt;
  }

  getAttemptById(id: string): Attempt | undefined {
    return this.attempts.get(id);
  }

  getAttemptsByUserId(userId: string): Attempt[] {
    return Array.from(this.attempts.values()).filter(a => a.userId === userId);
  }

  getAttemptsByExamId(examId: string): Attempt[] {
    return Array.from(this.attempts.values()).filter(a => a.examId === examId);
  }

  updateAttempt(id: string, updates: Partial<Attempt>): Attempt | undefined {
    const attempt = this.attempts.get(id);
    if (!attempt) return undefined;
    const updated = { ...attempt, ...updates };
    this.attempts.set(id, updated);
    return updated;
  }

  createOrUpdateProgress(progress: UserProgress): UserProgress {
    const key = `${progress.userId}-${progress.moduleId}-${progress.lessonId}`;
    this.progress.set(key, progress);
    return progress;
  }

  getProgressByUserId(userId: string): UserProgress[] {
    return Array.from(this.progress.values()).filter(p => p.userId === userId);
  }

  getProgressByUserAndModule(userId: string, moduleId: string): UserProgress[] {
    return Array.from(this.progress.values()).filter(
      p => p.userId === userId && p.moduleId === moduleId
    );
  }

  createNotification(notification: Notification): Notification {
    this.notifications.set(notification.id, notification);
    return notification;
  }

  getNotificationsByUserId(userId: string): Notification[] {
    return Array.from(this.notifications.values())
      .filter(n => n.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  updateNotification(id: string, updates: Partial<Notification>): Notification | undefined {
    const notification = this.notifications.get(id);
    if (!notification) return undefined;
    const updated = { ...notification, ...updates };
    this.notifications.set(id, updated);
    return updated;
  }

  storeRefreshToken(token: string, userId: string, expiresAt: Date): void {
    this.refreshTokens.set(token, { userId, expiresAt });
  }

  getRefreshToken(token: string): { userId: string; expiresAt: Date } | undefined {
    return this.refreshTokens.get(token);
  }

  deleteRefreshToken(token: string): boolean {
    return this.refreshTokens.delete(token);
  }

  clear(): void {
    this.users.clear();
    this.modules.clear();
    this.lessons.clear();
    this.questions.clear();
    this.exams.clear();
    this.attempts.clear();
    this.progress.clear();
    this.notifications.clear();
    this.refreshTokens.clear();
  }
}

export const db = new InMemoryDatabase();
