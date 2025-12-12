# Learning API Backend

Express.js REST API with authentication, module/lesson management, exam engine with auto-grading, and role-based access control.

## Features

- **Authentication**: JWT-based auth with access & refresh tokens
- **Role-Based Access Control**: LEARNER and ADMIN roles
- **Module & Lesson Management**: CRUD operations for learning content
- **Question Bank**: MCQ and short-answer questions
- **Exam Engine**: 
  - Start attempts, autosave answers, submit for grading
  - Deterministic MCQ auto-grading
  - Keyword-based short answer grading
- **Progress Tracking**: Completion %, time spent, accuracy stats
- **Notifications**: User notification feed
- **Validation**: Zod schemas for all inputs
- **Testing**: Integration tests with Jest & Supertest

## Quick Start

### Install Dependencies
```bash
npm install
```

### Environment Variables
Create `.env.local` in the project root:
```
JWT_ACCESS_SECRET=your-access-secret
JWT_REFRESH_SECRET=your-refresh-secret
PORT=3000
NODE_ENV=development
```

### Run the Server
```bash
npm run server
```

Development mode (auto-reload):
```bash
npm run server:dev
```

### Run Tests
```bash
npm test
```

Watch mode:
```bash
npm test:watch
```

## API Documentation

See [docs/api.md](../docs/api.md) for complete API documentation.

## Architecture

```
backend/
├── src/
│   ├── config/          # Configuration (JWT, bcrypt, server)
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth, validation, error handling
│   ├── models/          # In-memory database
│   ├── routes/          # Route definitions
│   ├── services/        # Business logic
│   ├── types/           # TypeScript types
│   ├── utils/           # Utilities (JWT, password, grading, response)
│   └── server.ts        # Express app entry point
└── tests/               # Integration tests
```

## Database

Currently uses an in-memory database for simplicity. Can be easily replaced with MongoDB, PostgreSQL, or any other database by implementing the same interface in `models/database.ts`.

## Auto-Grading

### MCQ
- Deterministic: exact match on answer index
- Correct → full points
- Incorrect → 0 points

### Short Answer
- **Exact match**: full points (case-insensitive)
- **Keyword-based**: 
  - Matches keywords in the answer
  - ≥60% keyword match → considered correct
  - Partial credit proportional to match percentage

## Role-Based Access

### LEARNER
- View published content
- Take exams
- View own progress & attempts

### ADMIN
- All learner permissions
- CRUD modules, lessons, questions, exams
- View all user data
- Manage question bank

## Testing

Integration tests cover:
- ✅ Auth flows (register, login, refresh, logout)
- ✅ Exam submission happy path
- ✅ MCQ auto-grading (deterministic)
- ✅ Short answer keyword-based grading
- ✅ Role-guarded admin routes reject learners
- ✅ Validation errors
- ✅ Unauthorized access

Run tests:
```bash
npm test
```

Coverage report will be generated in `coverage/` directory.

## Endpoints Summary

- **Auth**: `/api/auth/*` - register, login, refresh, logout
- **Users**: `/api/users/*` - profile, progress, notifications
- **Modules**: `/api/modules/*` - list, detail, CRUD (admin)
- **Lessons**: `/api/lessons/*` - detail, CRUD (admin), progress tracking
- **Questions**: `/api/questions/*` - CRUD (admin only)
- **Exams**: `/api/exams/*` - list, detail, CRUD (admin), attempt management

See [API Documentation](../docs/api.md) for details.
