import { db } from '../models/database';
import { Lesson, UserProgress } from '../types';
import { generateId } from '../utils/uuid';

export class LessonService {
  getLessonById(id: string, isAdmin: boolean) {
    const lesson = db.getLessonById(id);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    if (!isAdmin && !lesson.isPublished) {
      throw new Error('Lesson not available');
    }

    return lesson;
  }

  createLesson(data: Omit<Lesson, 'id' | 'createdAt' | 'updatedAt'>) {
    const module = db.getModuleById(data.moduleId);
    if (!module) {
      throw new Error('Module not found');
    }

    const lesson: Lesson = {
      id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return db.createLesson(lesson);
  }

  updateLesson(id: string, updates: Partial<Lesson>) {
    const lesson = db.updateLesson(id, updates);
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    return lesson;
  }

  deleteLesson(id: string) {
    const questions = db.getQuestionsByLessonId(id);
    if (questions.length > 0) {
      throw new Error('Cannot delete lesson with existing questions');
    }

    const deleted = db.deleteLesson(id);
    if (!deleted) {
      throw new Error('Lesson not found');
    }

    return { message: 'Lesson deleted successfully' };
  }

  recordProgress(userId: string, lessonId: string, timeSpentMinutes: number, completed: boolean) {
    const lesson = db.getLessonById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    const existingProgress = db.getProgressByUserId(userId).find(
      p => p.lessonId === lessonId
    );

    const progress: UserProgress = {
      userId,
      moduleId: lesson.moduleId,
      lessonId,
      completedAt: completed ? new Date() : existingProgress?.completedAt,
      timeSpentMinutes: (existingProgress?.timeSpentMinutes || 0) + timeSpentMinutes,
      lastAccessedAt: new Date()
    };

    return db.createOrUpdateProgress(progress);
  }
}

export const lessonService = new LessonService();
