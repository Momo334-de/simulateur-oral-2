import { db } from '../models/database';
import { Exam, Attempt, AttemptStatus } from '../types';
import { gradeAttempt } from '../utils/grading';
import { userService } from './user.service';
import { generateId } from '../utils/uuid';

export class ExamService {
  getExams(isAdmin: boolean, page: number, limit: number) {
    const allExams = db.getAllExams(!isAdmin);
    const total = allExams.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const exams = allExams.slice(start, end);

    return { exams, total };
  }

  getExamById(id: string, isAdmin: boolean) {
    const exam = db.getExamById(id);
    if (!exam) {
      throw new Error('Exam not found');
    }

    if (!isAdmin && !exam.isPublished) {
      throw new Error('Exam not available');
    }

    return exam;
  }

  createExam(data: Omit<Exam, 'id' | 'createdAt' | 'updatedAt'>) {
    for (const lessonId of data.lessonIds) {
      const lesson = db.getLessonById(lessonId);
      if (!lesson) {
        throw new Error(`Lesson ${lessonId} not found`);
      }
    }

    const exam: Exam = {
      id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return db.createExam(exam);
  }

  updateExam(id: string, updates: Partial<Exam>) {
    const exam = db.updateExam(id, updates);
    if (!exam) {
      throw new Error('Exam not found');
    }
    return exam;
  }

  deleteExam(id: string) {
    const attempts = db.getAttemptsByExamId(id);
    if (attempts.length > 0) {
      throw new Error('Cannot delete exam with existing attempts');
    }

    const deleted = db.deleteExam(id);
    if (!deleted) {
      throw new Error('Exam not found');
    }

    return { message: 'Exam deleted successfully' };
  }

  startAttempt(userId: string, examId: string) {
    const exam = db.getExamById(examId);
    if (!exam) {
      throw new Error('Exam not found');
    }

    if (!exam.isPublished) {
      throw new Error('Exam not available');
    }

    const existingInProgress = db.getAttemptsByUserId(userId).find(
      a => a.examId === examId && a.status === AttemptStatus.IN_PROGRESS
    );

    if (existingInProgress) {
      return this.getAttemptWithQuestions(existingInProgress.id);
    }

    const questions = exam.lessonIds.flatMap(lessonId => 
      db.getQuestionsByLessonId(lessonId)
    );

    const maxScore = questions.reduce((sum, q) => sum + q.points, 0);

    const attempt: Attempt = {
      id: generateId(),
      userId,
      examId,
      status: AttemptStatus.IN_PROGRESS,
      startedAt: new Date(),
      maxScore,
      answers: []
    };

    db.createAttempt(attempt);

    userService.createNotification(
      userId,
      'Exam Started',
      `You have started the exam: ${exam.title}`,
      'info'
    );

    return this.getAttemptWithQuestions(attempt.id);
  }

  getAttemptWithQuestions(attemptId: string) {
    const attempt = db.getAttemptById(attemptId);
    if (!attempt) {
      throw new Error('Attempt not found');
    }

    const exam = db.getExamById(attempt.examId);
    if (!exam) {
      throw new Error('Exam not found');
    }

    const questions = exam.lessonIds.flatMap(lessonId => 
      db.getQuestionsByLessonId(lessonId)
    ).map(q => {
      const { correctAnswer, keywords, ...questionForUser } = q;
      return attempt.status === AttemptStatus.IN_PROGRESS 
        ? questionForUser 
        : q;
    });

    return {
      ...attempt,
      exam,
      questions
    };
  }

  saveAnswer(userId: string, attemptId: string, questionId: string, answer: string | number) {
    const attempt = db.getAttemptById(attemptId);
    if (!attempt) {
      throw new Error('Attempt not found');
    }

    if (attempt.userId !== userId) {
      throw new Error('Unauthorized');
    }

    if (attempt.status !== AttemptStatus.IN_PROGRESS) {
      throw new Error('Attempt is not in progress');
    }

    const existingAnswerIndex = attempt.answers.findIndex(a => a.questionId === questionId);
    
    if (existingAnswerIndex >= 0) {
      attempt.answers[existingAnswerIndex].answer = answer;
    } else {
      attempt.answers.push({ questionId, answer });
    }

    db.updateAttempt(attemptId, { answers: attempt.answers });

    return { message: 'Answer saved successfully' };
  }

  submitAttempt(userId: string, attemptId: string) {
    const attempt = db.getAttemptById(attemptId);
    if (!attempt) {
      throw new Error('Attempt not found');
    }

    if (attempt.userId !== userId) {
      throw new Error('Unauthorized');
    }

    if (attempt.status !== AttemptStatus.IN_PROGRESS) {
      throw new Error('Attempt is not in progress');
    }

    const exam = db.getExamById(attempt.examId);
    if (!exam) {
      throw new Error('Exam not found');
    }

    const questions = exam.lessonIds.flatMap(lessonId => 
      db.getQuestionsByLessonId(lessonId)
    );

    const { gradedAnswers, totalScore, maxScore } = gradeAttempt(questions, attempt.answers);

    const updated = db.updateAttempt(attemptId, {
      status: AttemptStatus.GRADED,
      submittedAt: new Date(),
      score: totalScore,
      maxScore,
      answers: gradedAnswers,
      evaluationData: {
        gradedAt: new Date(),
        autoGraded: true
      }
    });

    const percentage = (totalScore / maxScore) * 100;
    const passed = percentage >= exam.passingScore;

    userService.createNotification(
      userId,
      passed ? 'Exam Passed!' : 'Exam Completed',
      `You scored ${totalScore}/${maxScore} (${percentage.toFixed(1)}%) on ${exam.title}`,
      passed ? 'success' : 'info'
    );

    return {
      ...updated,
      questions,
      passed,
      percentage: Math.round(percentage * 100) / 100
    };
  }

  getUserAttempts(userId: string, page: number, limit: number) {
    const allAttempts = db.getAttemptsByUserId(userId);
    const total = allAttempts.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const attempts = allAttempts
      .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
      .slice(start, end);

    return { attempts, total };
  }

  getAttemptById(userId: string, attemptId: string, isAdmin: boolean) {
    const attempt = db.getAttemptById(attemptId);
    if (!attempt) {
      throw new Error('Attempt not found');
    }

    if (!isAdmin && attempt.userId !== userId) {
      throw new Error('Unauthorized');
    }

    return this.getAttemptWithQuestions(attemptId);
  }
}

export const examService = new ExamService();
