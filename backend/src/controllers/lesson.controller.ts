import { Response } from 'express';
import { AuthRequest, UserRole } from '../types';
import { lessonService } from '../services/lesson.service';
import { sendSuccess, sendError } from '../utils/response';

export class LessonController {
  async getLessonById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const isAdmin = req.user?.role === UserRole.ADMIN;
      const lesson = lessonService.getLessonById(id, isAdmin);
      sendSuccess(res, lesson);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }

  async createLesson(req: AuthRequest, res: Response) {
    try {
      const lesson = lessonService.createLesson(req.body);
      sendSuccess(res, lesson, 'Lesson created successfully', 201);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async updateLesson(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const lesson = lessonService.updateLesson(id, req.body);
      sendSuccess(res, lesson, 'Lesson updated successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async deleteLesson(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const result = lessonService.deleteLesson(id);
      sendSuccess(res, result, 'Lesson deleted successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async recordProgress(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const { lessonId } = req.params;
      const { timeSpentMinutes, completed } = req.body;
      const progress = lessonService.recordProgress(userId, lessonId, timeSpentMinutes, completed);
      sendSuccess(res, progress, 'Progress recorded successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }
}

export const lessonController = new LessonController();
