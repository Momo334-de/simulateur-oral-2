import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import aiRoutes from './routes/aiRoutes';
import { initializeAIService } from './services/aiService';
import { APIError } from './types';

dotenv.config();

const app: Express = express();
const port = process.env.SERVER_PORT || 3001;

const provider = (process.env.AI_PROVIDER || 'gemini') as 'gemini' | 'openai';
const apiKey =
  provider === 'gemini' ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    `Missing API key for ${provider}. Set ${provider === 'gemini' ? 'GEMINI_API_KEY' : 'OPENAI_API_KEY'} in .env.local`
  );
}

initializeAIService({
  provider,
  apiKey,
  temperature: 0.7,
  maxTokens: 2048,
});

app.use(express.json({ limit: '10mb' }));
app.use(cors());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/ai/', limiter);

app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    provider,
    timestamp: new Date().toISOString(),
  });
});

// Expose the health endpoint at /ai/health for consistency
app.get('/ai/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    provider,
    timestamp: new Date().toISOString(),
  });
});

app.use('/ai', aiRoutes);

app.use((req: Request, res: Response) => {
  const error: APIError = {
    status: 404,
    message: 'Endpoint not found',
  };
  res.status(404).json(error);
});

app.use((err: any, req: Request, res: Response) => {
  console.error('Server error:', err);
  const error: APIError = {
    status: 500,
    message: 'Internal server error',
    error: err.message,
  };
  res.status(500).json(error);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`AI Tutoring Server running on http://0.0.0.0:${port}`);
  console.log(`Using ${provider} provider`);
});
