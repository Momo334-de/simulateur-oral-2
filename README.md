<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Education Management System

A comprehensive education platform with AI-powered oral simulation (frontend) and a robust backend for managing pedagogy modules, assessments, and student data.

## Project Structure

This is a monorepo containing:

- **Frontend**: React 19 + TypeScript + Vite application for Simulateur Oral Taalim - SVT
- **Backend**: Node.js + Express + Prisma with PostgreSQL for education data management

## Prerequisites

- Node.js 18+
- PostgreSQL 12+ (or use Docker)
- Docker (optional, for easy PostgreSQL setup)

## Quick Start

### Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key

3. Run the app:
   ```bash
   npm run dev
   ```

### Backend Setup

See [apps/backend/README.md](apps/backend/README.md) for detailed backend setup instructions.

**Quick Start:**
```bash
cd apps/backend

# Install dependencies
npm install

# Set up PostgreSQL (using Docker)
docker run -d --name postgres-education \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=education_db \
  -p 5432:5432 \
  postgres:15-alpine

# Create and apply migrations
npx prisma migrate dev --name init

# Seed database with test data
npm run seed

# Start the server (optional)
npm run dev
```

## Database Seeding

The backend includes a comprehensive seed script that populates the PostgreSQL database with:

- **10 Pedagogy Modules** covering all aspects of modern education
- **20 Lessons** (2 per module) with content outlines and resources
- **150 MCQ Questions** with 4 choices each and difficulty levels
- **30 Short Answer Questions** with answer keys
- **30 Essay Prompts** with detailed grading rubrics
- **2 Comprehensive Mock Exams** (120 minutes each, 60 questions each)
- **Sample User Accounts** for testing

To reseed:
```bash
cd apps/backend
npm run seed
```

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm install` - Install dependencies
- `npx prisma migrate dev` - Create and apply migrations
- `npm run seed` - Populate database with seed data
- `npm run dev` - Start Express server
- `npx prisma studio` - Open interactive database GUI

## Backend API

The backend provides REST endpoints for:
- Module management
- Exam management
- Question retrieval
- User profiles
- Learning progress

See [apps/backend/README.md](apps/backend/README.md) for complete API documentation.
