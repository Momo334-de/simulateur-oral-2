# Education Backend

A Node.js + Express + Prisma backend for the Education Management System with comprehensive pedagogy modules, questions, and mock exams.

## Project Structure

```
apps/backend/
├── prisma/
│   ├── schema.prisma        # Prisma database schema
│   ├── migrations/          # Database migrations (auto-generated)
│   └── seed.ts             # Database seeding script
├── src/
│   ├── server.ts           # Express server
│   ├── constants.ts        # Module slugs, titles, and constants
│   └── types.ts            # TypeScript type definitions
├── .env.example            # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

## Database Models

The system includes the following Prisma models:

### Core Models
- **User**: Learners and Administrators
- **Module**: 10 Pedagogy Modules with descriptions and objectives
- **Lesson**: Lessons within modules with content and resources
- **Question**: MCQ, Short Answer, and Essay questions
- **QuestionChoice**: Multiple choice options for MCQ questions
- **GradingRubric**: Rubrics with criteria for essay grading

### Assessment Models
- **Exam**: Mock exams and real assessments
- **ExamQuestion**: Mapping questions to exams with order
- **ExamModuleMapping**: Relating exams to modules
- **Attempt**: Student exam attempts/sessions
- **AttemptAnswer**: Student responses to questions
- **Result**: Assessment results and scores

### Support Models
- **LearningProgress**: Tracks student module progress
- **ModuleCompletionStatus**: Tracks completion milestones
- **Notification**: User notifications

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database (local or remote)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

3. **Update `.env` with your database credentials**
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/education_db"
   ```

### Database Setup

#### Option 1: Using Prisma Migrate (Recommended)

```bash
# Create and apply migrations
npx prisma migrate dev --name init

# This will:
# 1. Create the database (if it doesn't exist)
# 2. Apply all pending migrations
# 3. Generate Prisma Client
```

#### Option 2: Using Prisma Push (Development Only)

```bash
# Synchronize Prisma schema with database (without migrations)
npx prisma db push
```

### Seeding the Database

After setting up the database schema, populate it with baseline content:

```bash
npm run seed
```

This seed script creates:
- **10 Pedagogy Modules** with full descriptions and learning objectives:
  - Foundations of Pedagogy
  - Educational Psychology
  - Curriculum Design and Development
  - Assessment and Evaluation
  - Learning Theories and Frameworks
  - Classroom Management
  - Inclusive Education
  - Educational Technology and Digital Learning
  - Professional Development and Reflective Practice
  - Student Wellbeing and Mental Health

- **Lessons** for each module (2 lessons per module)

- **150 MCQ Questions** distributed across modules with:
  - Multiple choice options (4 options each)
  - Difficulty levels (Easy, Medium, Hard)
  - Explanations for each question

- **30 Short Answer Questions** with:
  - Difficulty levels
  - Model answer keys
  - Detailed explanations

- **30 Essay Prompts** with:
  - Full grading rubrics
  - Multiple grading criteria
  - Point distributions

- **2 Comprehensive Mock Exams**:
  - **Exam 1**: 40 MCQ + 15 Short Answer + 5 Essays (120 minutes)
  - **Exam 2**: 40 MCQ + 15 Short Answer + 5 Essays (120 minutes)
  - Module mappings for each exam
  - Diverse question types per exam

- **Sample User Accounts**:
  - Learner account: `learner@example.com`
  - Administrator account: `admin@example.com`

### Running the Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /health` - Server status

### Modules
- `GET /api/modules` - Get all modules with lessons
- `GET /api/modules/:id` - Get specific module with lessons

### Exams
- `GET /api/exams` - Get all exams with questions
- `GET /api/exams/:id` - Get specific exam with all questions and rubrics

### Questions
- `GET /api/questions` - Get all questions (supports filtering)
  - Query: `?type=MCQ&difficulty=HARD`

### Users
- `GET /api/users/:id` - Get user profile with attempts and progress

## Database Inspection

### Using Prisma Studio (GUI)

```bash
npx prisma studio
```

Opens an interactive database browser at `http://localhost:5555`

### Using psql (CLI)

```bash
psql -h localhost -U username -d education_db
```

## Constants and Enums

### Module Slugs
All modules have consistent slugs for frontend/backend alignment:

```typescript
PEDAGOGY_FOUNDATIONS
EDUCATIONAL_PSYCHOLOGY
CURRICULUM_DESIGN
ASSESSMENT_EVALUATION
LEARNING_THEORIES
CLASSROOM_MANAGEMENT
INCLUSIVE_EDUCATION
EDUCATIONAL_TECHNOLOGY
PROFESSIONAL_DEVELOPMENT
STUDENT_WELLBEING
```

### Difficulty Levels
```typescript
EASY
MEDIUM
HARD
```

### Question Types
```typescript
MCQ      // Multiple Choice Question
SHORT    // Short Answer
ESSAY    // Essay / Long Answer
```

### User Roles
```typescript
LEARNER
ADMIN
```

### Exam Status
```typescript
IN_PROGRESS
SUBMITTED
GRADED
```

## Migrations

### Viewing Migrations
```bash
ls prisma/migrations/
```

### Creating a New Migration
```bash
npx prisma migrate dev --name description_of_change
```

### Resetting Database (⚠️ Deletes all data)
```bash
npx prisma migrate reset
```

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
npx prisma db execute --stdin < /dev/null
```

### Clear Prisma Cache
```bash
rm -rf node_modules/.prisma/client
npm install
```

### Regenerate Prisma Client
```bash
npx prisma generate
```

### View Database Logs
```bash
# PostgreSQL logs
tail -f /var/log/postgresql/postgresql.log
```

## Development Workflow

1. **Make schema changes** in `prisma/schema.prisma`
2. **Create a migration**:
   ```bash
   npx prisma migrate dev --name describe_change
   ```
3. **Update seed data** in `prisma/seed.ts` if needed
4. **Reseed** (if testing):
   ```bash
   npx prisma migrate reset
   npm run seed
   ```

## Production Deployment

```bash
# Deploy migrations
npx prisma migrate deploy

# Do NOT run seed in production unless intended
```

## Performance Tips

- Use Prisma's `include` selectively
- Add database indexes for frequently queried fields
- Implement pagination for large result sets
- Cache Prisma Client instance

## License

MIT
