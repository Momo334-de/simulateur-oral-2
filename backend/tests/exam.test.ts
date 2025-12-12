import request from 'supertest';
import app from '../src/server';
import { db } from '../src/models/database';
import { UserRole, QuestionType } from '../src/types';

describe('Exam API', () => {
  let learnerToken: string;
  let adminToken: string;
  let moduleId: string;
  let lessonId: string;
  let examId: string;

  beforeEach(async () => {
    db.clear();

    const learnerResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'learner@test.com',
        password: 'password123',
        name: 'Test Learner',
        role: UserRole.LEARNER
      });
    learnerToken = learnerResponse.body.data.accessToken;

    const adminResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'admin@test.com',
        password: 'password123',
        name: 'Test Admin',
        role: UserRole.ADMIN
      });
    adminToken = adminResponse.body.data.accessToken;

    const moduleResponse = await request(app)
      .post('/api/modules')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Test Module',
        description: 'Test module description',
        level: '1AC',
        domain: 'Biologie',
        isPublished: true
      });
    moduleId = moduleResponse.body.data.id;

    const lessonResponse = await request(app)
      .post('/api/lessons')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        moduleId,
        title: 'Test Lesson',
        content: 'Test lesson content',
        durationMinutes: 30,
        objectives: ['Learn basics'],
        isPublished: true
      });
    lessonId = lessonResponse.body.data.id;

    await request(app)
      .post('/api/questions')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        lessonId,
        type: QuestionType.MCQ,
        text: 'What is 2+2?',
        options: ['3', '4', '5', '6'],
        correctAnswer: 1,
        points: 10
      });

    await request(app)
      .post('/api/questions')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        lessonId,
        type: QuestionType.MCQ,
        text: 'What is the capital of France?',
        options: ['London', 'Paris', 'Berlin', 'Madrid'],
        correctAnswer: 1,
        points: 10
      });

    const examResponse = await request(app)
      .post('/api/exams')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Test Exam',
        description: 'Test exam description',
        moduleId,
        lessonIds: [lessonId],
        duration: 60,
        passingScore: 60,
        isPublished: true
      });
    examId = examResponse.body.data.id;
  });

  describe('Exam CRUD', () => {
    it('should create an exam (admin only)', async () => {
      const response = await request(app)
        .post('/api/exams')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'New Exam',
          description: 'New exam description',
          lessonIds: [lessonId],
          duration: 45,
          passingScore: 70,
          isPublished: true
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('New Exam');
    });

    it('should reject exam creation by learner', async () => {
      const response = await request(app)
        .post('/api/exams')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          title: 'New Exam',
          description: 'New exam description',
          lessonIds: [lessonId],
          duration: 45,
          passingScore: 70
        });

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });

    it('should list exams', async () => {
      const response = await request(app)
        .get('/api/exams')
        .query({ page: '1', limit: '10' })
        .set('Authorization', `Bearer ${learnerToken}`);

      if (response.status !== 200) {
        console.log('Error response:', JSON.stringify(response.body, null, 2));
        console.log('Query sent:', { page: '1', limit: '10' });
      }

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
    });
  });

  describe('Exam Attempts', () => {
    it('should start an exam attempt', async () => {
      const response = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe('IN_PROGRESS');
      expect(response.body.data.questions).toBeInstanceOf(Array);
      expect(response.body.data.questions.length).toBe(2);
      expect(response.body.data.questions[0].correctAnswer).toBeUndefined();
    });

    it('should save an answer during attempt', async () => {
      const startResponse = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      const attemptId = startResponse.body.data.id;
      const questionId = startResponse.body.data.questions[0].id;

      const response = await request(app)
        .post('/api/exams/attempts/save-answer')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          attemptId,
          questionId,
          answer: 1
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should submit attempt and auto-grade MCQ', async () => {
      const startResponse = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      const attemptId = startResponse.body.data.id;
      const questions = startResponse.body.data.questions;

      await request(app)
        .post('/api/exams/attempts/save-answer')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          attemptId,
          questionId: questions[0].id,
          answer: 1
        });

      await request(app)
        .post('/api/exams/attempts/save-answer')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          attemptId,
          questionId: questions[1].id,
          answer: 1
        });

      const submitResponse = await request(app)
        .post('/api/exams/attempts/submit')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ attemptId });

      expect(submitResponse.status).toBe(200);
      expect(submitResponse.body.success).toBe(true);
      expect(submitResponse.body.data.status).toBe('GRADED');
      expect(submitResponse.body.data.score).toBe(20);
      expect(submitResponse.body.data.maxScore).toBe(20);
      expect(submitResponse.body.data.passed).toBe(true);
      expect(submitResponse.body.data.percentage).toBe(100);
      expect(submitResponse.body.data.answers.every((a: any) => a.isCorrect)).toBe(true);
    });

    it('should auto-grade MCQ correctly with wrong answers', async () => {
      const startResponse = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      const attemptId = startResponse.body.data.id;
      const questions = startResponse.body.data.questions;

      await request(app)
        .post('/api/exams/attempts/save-answer')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          attemptId,
          questionId: questions[0].id,
          answer: 0
        });

      await request(app)
        .post('/api/exams/attempts/save-answer')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          attemptId,
          questionId: questions[1].id,
          answer: 1
        });

      const submitResponse = await request(app)
        .post('/api/exams/attempts/submit')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ attemptId });

      expect(submitResponse.status).toBe(200);
      expect(submitResponse.body.data.score).toBe(10);
      expect(submitResponse.body.data.maxScore).toBe(20);
      expect(submitResponse.body.data.percentage).toBe(50);
      expect(submitResponse.body.data.passed).toBe(false);
      expect(submitResponse.body.data.answers[0].isCorrect).toBe(false);
      expect(submitResponse.body.data.answers[1].isCorrect).toBe(true);
    });

    it('should list user attempts', async () => {
      await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      const response = await request(app)
        .get('/api/exams/attempts/my-attempts')
        .query({ page: 1, limit: 10 })
        .set('Authorization', `Bearer ${learnerToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should return existing in-progress attempt when starting same exam', async () => {
      const firstStart = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      const secondStart = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId });

      expect(secondStart.status).toBe(201);
      expect(secondStart.body.data.id).toBe(firstStart.body.data.id);
    });
  });

  describe('Short Answer Grading', () => {
    let shortAnswerExamId: string;

    beforeEach(async () => {
      await request(app)
        .post('/api/questions')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          lessonId,
          type: QuestionType.SHORT_ANSWER,
          text: 'What is photosynthesis?',
          correctAnswer: 'Process by which plants convert light energy into chemical energy',
          keywords: ['plants', 'light', 'energy', 'chlorophyll'],
          points: 15
        });

      const examResponse = await request(app)
        .post('/api/exams')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Short Answer Exam',
          description: 'Test short answer grading',
          lessonIds: [lessonId],
          duration: 60,
          passingScore: 60,
          isPublished: true
        });
      shortAnswerExamId = examResponse.body.data.id;
    });

    it('should grade short answer with keyword matching', async () => {
      const startResponse = await request(app)
        .post('/api/exams/attempts/start')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ examId: shortAnswerExamId });

      const attemptId = startResponse.body.data.id;
      const shortAnswerQuestion = startResponse.body.data.questions.find(
        (q: any) => q.type === QuestionType.SHORT_ANSWER
      );

      await request(app)
        .post('/api/exams/attempts/save-answer')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({
          attemptId,
          questionId: shortAnswerQuestion.id,
          answer: 'Plants use light and chlorophyll to create energy through photosynthesis'
        });

      const submitResponse = await request(app)
        .post('/api/exams/attempts/submit')
        .set('Authorization', `Bearer ${learnerToken}`)
        .send({ attemptId });

      const shortAnswerGrade = submitResponse.body.data.answers.find(
        (a: any) => a.questionId === shortAnswerQuestion.id
      );

      expect(shortAnswerGrade.isCorrect).toBe(true);
      expect(shortAnswerGrade.pointsEarned).toBeGreaterThan(0);
    });
  });
});
