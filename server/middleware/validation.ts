import { Request, Response, NextFunction } from 'express';
import { APIError } from '../types';

export function validateExplanationRequest(req: Request, res: Response, next: NextFunction) {
  const { module, lesson, question } = req.body;

  if (!module || !lesson || !question) {
    const error: APIError = {
      status: 400,
      message: 'Missing required fields: module, lesson, question',
    };
    return res.status(400).json(error);
  }

  if (typeof module !== 'string' || typeof lesson !== 'string' || typeof question !== 'string') {
    const error: APIError = {
      status: 400,
      message: 'Fields must be strings',
    };
    return res.status(400).json(error);
  }

  next();
}

export function validateQuestionGenerationRequest(req: Request, res: Response, next: NextFunction) {
  const { module, lesson, difficulty, type } = req.body;

  if (!module || !lesson || !difficulty || !type) {
    const error: APIError = {
      status: 400,
      message: 'Missing required fields: module, lesson, difficulty, type',
    };
    return res.status(400).json(error);
  }

  if (!['easy', 'medium', 'hard'].includes(difficulty)) {
    const error: APIError = {
      status: 400,
      message: 'Invalid difficulty level. Must be: easy, medium, hard',
    };
    return res.status(400).json(error);
  }

  if (!['mcq', 'essay'].includes(type)) {
    const error: APIError = {
      status: 400,
      message: 'Invalid question type. Must be: mcq, essay',
    };
    return res.status(400).json(error);
  }

  next();
}

export function validateEssayScoringRequest(req: Request, res: Response, next: NextFunction) {
  const { essay, question, rubric } = req.body;

  if (!essay || !question || !rubric) {
    const error: APIError = {
      status: 400,
      message: 'Missing required fields: essay, question, rubric',
    };
    return res.status(400).json(error);
  }

  if (!Array.isArray(rubric) || rubric.length === 0) {
    const error: APIError = {
      status: 400,
      message: 'Rubric must be a non-empty array',
    };
    return res.status(400).json(error);
  }

  for (const criterion of rubric) {
    if (!criterion.name || !criterion.maxScore || !criterion.description) {
      const error: APIError = {
        status: 400,
        message: 'Each rubric criterion must have: name, maxScore, description',
      };
      return res.status(400).json(error);
    }
  }

  next();
}
