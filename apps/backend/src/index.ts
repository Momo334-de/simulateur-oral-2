import express, { Express, Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app: Express = express();
const prisma = new PrismaClient();
const port = parseInt(process.env.PORT || '5000', 10);

app.use(express.json());

interface AppError extends Error {
  statusCode?: number;
}

app.get('/health', async (req: Request, res: Response) => {
  try {
    await prisma.health.findFirst();
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      port: port
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      message: 'Database connection failed',
      timestamp: new Date().toISOString()
    });
  }
});

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Simulateur Oral Taalim - SVT Backend API' });
});

app.use((err: AppError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error',
    status: statusCode,
    timestamp: new Date().toISOString()
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Backend server running at http://0.0.0.0:${port}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
