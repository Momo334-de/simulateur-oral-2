import { Response } from 'express';
import { AuthRequest, UserRole } from '../types';
import { examService } from '../services/exam.service';
import { sendSuccess, sendError, sendPaginated } from '../utils/response';

export class ExamController {
  async getExams(req: AuthRequest, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const isAdmin = req.user?.role === UserRole.ADMIN;
      const { exams, total } = examService.getExams(isAdmin, page, limit);
      sendPaginated(res, exams, page, limit, total);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getExamById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const isAdmin = req.user?.role === UserRole.ADMIN;
      const exam = examService.getExamById(id, isAdmin);
      sendSuccess(res, exam);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }

  async createExam(req: AuthRequest, res: Response) {
    try {
      const exam = examService.createExam(req.body);
      sendSuccess(res, exam, 'Exam created successfully', 201);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async updateExam(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const exam = examService.updateExam(id, req.body);
      sendSuccess(res, exam, 'Exam updated successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async deleteExam(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const result = examService.deleteExam(id);
      sendSuccess(res, result, 'Exam deleted successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async startAttempt(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const { examId } = req.body;
      const attempt = examService.startAttempt(userId, examId);
      sendSuccess(res, attempt, 'Attempt started successfully', 201);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async saveAnswer(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const { attemptId, questionId, answer } = req.body;
      const result = examService.saveAnswer(userId, attemptId, questionId, answer);
      sendSuccess(res, result, 'Answer saved successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async submitAttempt(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const { attemptId } = req.body;
      const result = examService.submitAttempt(userId, attemptId);
      sendSuccess(res, result, 'Attempt submitted and graded successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getUserAttempts(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const page = parseInt(req.query.page as string) || 1;
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const { attempts, total } = examService.getUserAttempts(userId, page, limit);
      sendPaginated(res, attempts, page, limit, total);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getAttemptById(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      const isAdmin = req.user?.role === UserRole.ADMIN;
      const attempt = examService.getAttemptById(userId, id, isAdmin);
      sendSuccess(res, attempt);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }
}

export const examController = new ExamController();
