import { Router, Request, Response } from 'express';
import { getAIService } from '../services/aiService';
import { cacheMiddleware } from '../middleware/cache';
import {
  validateExplanationRequest,
  validateQuestionGenerationRequest,
  validateEssayScoringRequest,
} from '../middleware/validation';
import { APIError } from '../types';

const router = Router();

router.post(
  '/explain',
  validateExplanationRequest,
  cacheMiddleware,
  async (req: Request, res: Response) => {
    try {
      const { module, lesson, question, context } = req.body;
      const aiService = getAIService();

      const response = await aiService.explainConcept({
        module,
        lesson,
        question,
        context,
      });

      res.json(response);
    } catch (error) {
      const errorResponse: APIError = {
        status: 500,
        message: 'Error explaining concept',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
      res.status(500).json(errorResponse);
    }
  }
);

router.post(
  '/explain-stream',
  validateExplanationRequest,
  async (req: Request, res: Response) => {
    try {
      const { module, lesson, question, context } = req.body;
      const aiService = getAIService();

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const stream = aiService.explainConceptStream({
        module,
        lesson,
        question,
        context,
      });

      for await (const chunk of stream) {
        res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`);
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (error) {
      const errorResponse: APIError = {
        status: 500,
        message: 'Error streaming explanation',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
      res.status(500).json(errorResponse);
    }
  }
);

router.post(
  '/generate-questions',
  validateQuestionGenerationRequest,
  cacheMiddleware,
  async (req: Request, res: Response) => {
    try {
      const { module, lesson, difficulty, type, count } = req.body;
      const aiService = getAIService();

      const response = await aiService.generateQuestions({
        module,
        lesson,
        difficulty,
        type,
        count,
      });

      res.json(response);
    } catch (error) {
      const errorResponse: APIError = {
        status: 500,
        message: 'Error generating questions',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
      res.status(500).json(errorResponse);
    }
  }
);

router.post(
  '/score-essay',
  validateEssayScoringRequest,
  async (req: Request, res: Response) => {
    try {
      const { essay, question, rubric, context } = req.body;
      const aiService = getAIService();

      const response = await aiService.scoreEssay({
        essay,
        question,
        rubric,
        context,
      });

      res.json(response);
    } catch (error) {
      const errorResponse: APIError = {
        status: 500,
        message: 'Error scoring essay',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
      res.status(500).json(errorResponse);
    }
  }
);

export default router;
