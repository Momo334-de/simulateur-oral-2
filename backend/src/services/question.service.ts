import { db } from '../models/database';
import { Question } from '../types';
import { generateId } from '../utils/uuid';

export class QuestionService {
  getQuestionsByLessonId(lessonId: string) {
    const lesson = db.getLessonById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    return db.getQuestionsByLessonId(lessonId);
  }

  getQuestionById(id: string) {
    const question = db.getQuestionById(id);
    if (!question) {
      throw new Error('Question not found');
    }
    return question;
  }

  createQuestion(data: Omit<Question, 'id' | 'createdAt' | 'updatedAt'>) {
    const lesson = db.getLessonById(data.lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    const question: Question = {
      id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return db.createQuestion(question);
  }

  updateQuestion(id: string, updates: Partial<Question>) {
    const question = db.updateQuestion(id, updates);
    if (!question) {
      throw new Error('Question not found');
    }
    return question;
  }

  deleteQuestion(id: string) {
    const deleted = db.deleteQuestion(id);
    if (!deleted) {
      throw new Error('Question not found');
    }

    return { message: 'Question deleted successfully' };
  }

  getAllQuestions(page: number, limit: number) {
    const allQuestions = db.getAllQuestions();
    const total = allQuestions.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const questions = allQuestions.slice(start, end);

    return { questions, total };
  }
}

export const questionService = new QuestionService();
