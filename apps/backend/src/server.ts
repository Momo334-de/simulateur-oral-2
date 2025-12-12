import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Module endpoints
app.get('/api/modules', async (req, res) => {
  try {
    const modules = await prisma.module.findMany({
      include: {
        lessons: true,
        examModuleMapping: true,
      },
      orderBy: {
        position: 'asc',
      },
    });
    res.json(modules);
  } catch (error) {
    console.error('Error fetching modules:', error);
    res.status(500).json({ error: 'Failed to fetch modules' });
  }
});

app.get('/api/modules/:id', async (req, res) => {
  try {
    const module = await prisma.module.findUnique({
      where: { id: req.params.id },
      include: {
        lessons: {
          orderBy: { position: 'asc' },
        },
        examModuleMapping: {
          include: { exam: true },
        },
      },
    });
    if (!module) {
      res.status(404).json({ error: 'Module not found' });
      return;
    }
    res.json(module);
  } catch (error) {
    console.error('Error fetching module:', error);
    res.status(500).json({ error: 'Failed to fetch module' });
  }
});

// Exam endpoints
app.get('/api/exams', async (req, res) => {
  try {
    const exams = await prisma.exam.findMany({
      include: {
        moduleMapping: true,
        questions: {
          include: {
            question: true,
          },
        },
      },
    });
    res.json(exams);
  } catch (error) {
    console.error('Error fetching exams:', error);
    res.status(500).json({ error: 'Failed to fetch exams' });
  }
});

app.get('/api/exams/:id', async (req, res) => {
  try {
    const exam = await prisma.exam.findUnique({
      where: { id: req.params.id },
      include: {
        moduleMapping: {
          include: { module: true },
        },
        questions: {
          include: {
            question: {
              include: {
                choices: {
                  orderBy: { position: 'asc' },
                },
                rubric: {
                  include: {
                    criteria: {
                      orderBy: { position: 'asc' },
                    },
                  },
                },
              },
            },
          },
          orderBy: { position: 'asc' },
        },
      },
    });
    if (!exam) {
      res.status(404).json({ error: 'Exam not found' });
      return;
    }
    res.json(exam);
  } catch (error) {
    console.error('Error fetching exam:', error);
    res.status(500).json({ error: 'Failed to fetch exam' });
  }
});

// Question endpoints
app.get('/api/questions', async (req, res) => {
  try {
    const { type, difficulty } = req.query;
    const questions = await prisma.question.findMany({
      where: {
        ...(type && { type: type as string }),
        ...(difficulty && { difficulty: difficulty as string }),
      },
      include: {
        choices: {
          orderBy: { position: 'asc' },
        },
        rubric: {
          include: {
            criteria: {
              orderBy: { position: 'asc' },
            },
          },
        },
      },
    });
    res.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// User endpoints
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      include: {
        attempts: {
          include: {
            exam: true,
            result: true,
          },
        },
        progress: {
          include: {
            module: true,
          },
        },
      },
    });
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ Database connected: ${process.env.DATABASE_URL}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});
