import { Response } from 'express';
import { AuthRequest } from '../types';
import { questionService } from '../services/question.service';
import { sendSuccess, sendError, sendPaginated } from '../utils/response';

export class QuestionController {
  async getQuestionsByLessonId(req: AuthRequest, res: Response) {
    try {
      const { lessonId } = req.params;
      const questions = questionService.getQuestionsByLessonId(lessonId);
      sendSuccess(res, questions);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }

  async getQuestionById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const question = questionService.getQuestionById(id);
      sendSuccess(res, question);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }

  async createQuestion(req: AuthRequest, res: Response) {
    try {
      const question = questionService.createQuestion(req.body);
      sendSuccess(res, question, 'Question created successfully', 201);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async updateQuestion(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const question = questionService.updateQuestion(id, req.body);
      sendSuccess(res, question, 'Question updated successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async deleteQuestion(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const result = questionService.deleteQuestion(id);
      sendSuccess(res, result, 'Question deleted successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getAllQuestions(req: AuthRequest, res: Response) {
    try {
      const { page, limit } = req.query as any;
      const { questions, total } = questionService.getAllQuestions(page, limit);
      sendPaginated(res, questions, page, limit, total);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }
}

export const questionController = new QuestionController();
