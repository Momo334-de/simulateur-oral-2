# Simulateur Oral Taalim - SVT

A full-stack simulator for CRMEF (Centres de Formation des Maîtres) oral exams - SVT specialization.

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## Project Structure

This is a monorepo with the following structure:

```
simulateur-oral-taalim-svt/
├── apps/
│   ├── frontend/          # React 19 + Vite + TypeScript SPA
│   │   ├── src/
│   │   │   ├── App.tsx
│   │   │   ├── index.tsx
│   │   │   ├── index.css
│   │   │   ├── store.ts        # Zustand state management
│   │   │   ├── types.ts
│   │   │   └── constants.ts
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.ts
│   │   ├── postcss.config.cjs
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── backend/           # Express + TypeScript + Prisma
│       ├── src/
│       │   └── index.ts
│       ├── prisma/
│       │   └── schema.prisma
│       ├── tsconfig.json
│       └── package.json
│
├── .env                   # Shared environment variables
├── .env.frontend         # Frontend-specific environment variables
├── .env.backend          # Backend-specific environment variables
├── package.json          # Root package with workspace scripts
└── README.md
```

## Features

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4 (compiled locally, not CDN)
- **State Management**: Zustand
- **UI Components**: Lucide React icons, Recharts, Framer Motion animations
- **AI Integration**: Google Generative AI (Gemini API)

### Backend
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Development**: ts-node-dev for hot-reload
- **Configuration**: dotenv for environment management
- **API Features**: Health check endpoint, centralized error handling

## Prerequisites

- **Node.js** (v16+)
- **npm** (v7+) for workspace support
- **PostgreSQL** (v12+) - for backend database

## Installation

### 1. Install all dependencies

```bash
npm install
```

This will install root dependencies and workspace dependencies for both apps.

### 2. Configure Environment Variables

Create or update the environment files:

- **`.env`** - Shared variables
- **`.env.frontend`** - Frontend variables (GEMINI_API_KEY, BACKEND_URL)
- **`.env.backend`** - Backend variables (DATABASE_URL, PORT)

Example `.env.frontend`:
```
GEMINI_API_KEY=your_gemini_api_key
BACKEND_URL=http://localhost:5000
```

Example `.env.backend`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/simulateur_oral
PORT=5000
NODE_ENV=development
```

### 3. Setup Database (Backend only)

```bash
cd apps/backend
npx prisma generate
npx prisma migrate dev --name init
```

## Running the Application

### Development Mode

**Run both frontend and backend concurrently:**
```bash
npm run dev:all
```

**Run frontend only:**
```bash
npm run dev:frontend
```
- Frontend will be available at `http://localhost:3000`
- Tailwind CSS will be compiled from `apps/frontend/src/index.css`

**Run backend only:**
```bash
npm run dev:backend
```
- Backend will be available at `http://localhost:5000`
- Health check: `GET http://localhost:5000/health`

### Production Build

```bash
npm run build
```

This will build both frontend and backend.

### Production Start

```bash
npm run start:frontend
npm run start:backend
```

## API Endpoints

### Health Check
- **GET** `/health` - Returns server health status

```json
{
  "status": "healthy",
  "timestamp": "2025-01-01T12:00:00.000Z",
  "port": 5000
}
```

## Type Checking

Run TypeScript type checking for all apps:
```bash
npm run type-check
```

## Frontend Development

Navigate to `apps/frontend/`:

```bash
cd apps/frontend
npm run dev
```

Features:
- Hot module replacement (HMR) enabled
- Tailwind CSS compiled locally
- Support for path alias `@` pointing to `src/`

## Backend Development

Navigate to `apps/backend/`:

```bash
cd apps/backend
npm run dev
```

Features:
- Auto-restart on file changes (ts-node-dev)
- TypeScript compilation on the fly
- Database migrations with Prisma

## Project Phases

The CRMEF oral exam simulator consists of these phases:

1. **Dashboard** - Introduction and mode selection
2. **Draw** - Random topic selection from SVT curriculum
3. **Presentation** - Lesson plan preparation (30 min)
4. **Interview** - AI-powered jury interview (30 min)
5. **Evaluation** - Detailed evaluation report generation

## Architecture

### Frontend (apps/frontend/)
- React component hierarchy with Layout wrapper
- Zustand store for phase navigation, topic management, and chat history
- Vite configuration with environment variable injection
- Tailwind CSS pipeline with custom ministry/nature colors

### Backend (apps/backend/)
- Express app with centralized error handling middleware
- Prisma client for database operations
- Health check endpoint for uptime monitoring
- TypeScript for type safety
- Environment-based configuration via dotenv

## Contributing

Please follow the existing code style and structure.

## License

MIT

## Documentation

View your app in AI Studio: https://ai.studio/apps/drive/1a_nLluLO5y3eKr7I9DL0wJQpNZ1Tall6
