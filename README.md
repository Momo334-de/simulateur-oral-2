<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Simulateur Oral Taalim - SVT with AI Tutoring Services

A comprehensive AI-powered educational platform for SVT (Sciences de la Vie et de la Terre) exam preparation with integrated OpenAI and Google Gemini support.

View your app in AI Studio: https://ai.studio/apps/drive/1a_nLluLO5y3eKr7I9DL0wJQpNZ1Tall6

## Features

### Core Platform
- 📚 Oral exam simulator for 1AC, 2AC, and 3AC levels
- 🎯 Random topic selection with preparation phase
- 🤖 AI-powered jury simulation using Gemini
- 📊 Comprehensive evaluation reports
- 🎓 Strict and Coach mode support

### AI Tutoring Services
- 💡 **Concept Explanations**: Real-time explanations with examples using AI
- 📝 **Question Generation**: Auto-generate MCQ and essay practice questions
- ✅ **Essay Scoring**: Rubric-based essay evaluation with feedback
- 🔄 **Streaming Support**: Real-time streaming of explanations
- ⚡ **Intelligent Caching**: 5-minute TTL on recent results
- 🛡️ **Rate Limiting**: Built-in protection against abuse

## Architecture

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **Styling**: Tailwind CSS (CDN)
- **UI Components**: Lucide React, Recharts, Framer Motion

### Backend
- **Runtime**: Node.js with Express
- **AI Providers**: OpenAI (GPT-4o-mini) or Google Gemini (2.0-flash)
- **Caching**: Node Cache
- **Rate Limiting**: Express Rate Limit
- **Language**: TypeScript

## Run Locally

**Prerequisites:**  Node.js 16+

### 1. Install dependencies
```bash
npm install
```

### 2. Configure API Keys

Edit [.env.local](.env.local):

```env
# Choose AI provider: 'gemini' or 'openai'
AI_PROVIDER=gemini

# Required API key for your chosen provider
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Server configuration
SERVER_PORT=3001
```

Get your API keys:
- [Google Gemini API](https://ai.google.dev/)
- [OpenAI API](https://platform.openai.com/api-keys)

### 3. Run the Application

#### Option A: Frontend only (without AI features)
```bash
npm run dev
```
Opens on http://localhost:3000

#### Option B: Full stack (with AI services)
```bash
# Terminal 1: Start backend
npm run dev:server

# Terminal 2: Start frontend
npm run dev
```

Or use combined script:
```bash
npm run dev:both
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- API Proxy: http://localhost:3000/api

## Backend API Documentation

See [server/README.md](server/README.md) for detailed API documentation.

### Quick API Examples

**Explain a Concept:**
```bash
curl -X POST http://localhost:3001/ai/explain \
  -H "Content-Type: application/json" \
  -d '{
    "module": "Biologie",
    "lesson": "Photosynthèse",
    "question": "What is photosynthesis?"
  }'
```

**Generate Practice Questions:**
```bash
curl -X POST http://localhost:3001/ai/generate-questions \
  -H "Content-Type: application/json" \
  -d '{
    "module": "Biologie",
    "lesson": "Génétique",
    "difficulty": "medium",
    "type": "mcq",
    "count": 3
  }'
```

**Score an Essay:**
```bash
curl -X POST http://localhost:3001/ai/score-essay \
  -H "Content-Type: application/json" \
  -d '{
    "essay": "Student essay text...",
    "question": "Essay prompt...",
    "rubric": [
      {"name": "Accuracy", "maxScore": 5, "description": "..."}
    ]
  }'
```

## Frontend Integration

Use AI hooks and components in your React pages:

```typescript
import { useExplainConcept, useGenerateQuestions, useScoreEssay } from './hooks/useAI';
import { AILessonContext, AIEssayFeedback, AIQuestionGenerator } from './components';

function LessonPage() {
  return (
    <>
      <h1>Lesson Content</h1>
      <AILessonContext 
        module="Biologie"
        lesson="Respiration"
        level="2AC"
      />
    </>
  );
}
```

See [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) for comprehensive integration examples.

## Project Structure

```
/
├── App.tsx                      # Main application component
├── index.tsx                    # React entry point
├── store.ts                     # Zustand state management
├── types.ts                     # Frontend TypeScript definitions
├── constants.ts                 # SVT topics and system prompts
├── server/                      # Express backend
│   ├── index.ts                # Server entry point
│   ├── types.ts                # Backend types
│   ├── services/               # AI service implementations
│   │   ├── aiService.ts       # Factory & coordinator
│   │   ├── geminiService.ts   # Google Gemini provider
│   │   └── openaiService.ts   # OpenAI provider
│   ├── routes/                 # API endpoints
│   │   └── aiRoutes.ts        # AI-related endpoints
│   └── middleware/             # Express middleware
│       ├── cache.ts            # Response caching
│       └── validation.ts       # Request validation
├── components/                 # React components
│   ├── AIExplanation.tsx      # Explanation UI
│   ├── AIQuestionGenerator.tsx # Question generation
│   ├── AIEssayFeedback.tsx    # Essay scoring
│   ├── AILessonContext.tsx    # Complete lesson assistant
│   └── AdminQuestionEditor.tsx # Question management
├── hooks/                      # React hooks
│   └── useAI.ts               # AI service hooks
└── README.md                   # This file
```

## Key Files

- **Backend API**: [server/index.ts](server/index.ts)
- **AI Services**: [server/services/](server/services/)
- **Frontend Hooks**: [hooks/useAI.ts](hooks/useAI.ts)
- **UI Components**: [components/](components/)
- **Type Definitions**: [types.ts](types.ts) and [server/types.ts](server/types.ts)
- **API Documentation**: [server/README.md](server/README.md)
- **Integration Guide**: [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)

## Environment Variables

```env
# AI Provider selection
AI_PROVIDER=gemini|openai          # Default: gemini

# API Keys
GEMINI_API_KEY=sk-...              # Required if using Gemini
OPENAI_API_KEY=sk-...              # Required if using OpenAI

# Server Configuration
SERVER_PORT=3001                   # Default: 3001
```

## Scripts

```bash
npm run dev              # Start frontend dev server (port 3000)
npm run dev:server      # Start backend server (port 3001)
npm run dev:both        # Start both frontend and backend
npm run build           # Build frontend for production
npm run preview         # Preview production build
```

## Configuration

### Switching AI Providers

Simply change `AI_PROVIDER` in `.env.local`:

```env
# Use Google Gemini (default)
AI_PROVIDER=gemini
GEMINI_API_KEY=your_key_here

# Or use OpenAI
AI_PROVIDER=openai
OPENAI_API_KEY=your_key_here
```

No code changes required! The system automatically uses the configured provider.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Performance

- **Cached Responses**: 5-minute TTL on recent results
- **Rate Limiting**: 100 requests per 15 minutes
- **Streaming**: Real-time explanations for better UX
- **Lazy Loading**: AI components load on demand

## Troubleshooting

### Backend won't start
```bash
# Check if port 3001 is in use
lsof -i :3001

# Kill process using the port
kill -9 <PID>
```

### API key errors
- Verify keys in `.env.local`
- Ensure keys have proper permissions
- Check provider is correctly set

### CORS errors
- Confirm backend is running
- Check vite.config.ts proxy settings
- Verify frontend is on localhost:3000

### Rate limited
- Wait 15 minutes or reduce request frequency
- Adjust limit in [server/index.ts](server/index.ts)

## API Rate Limits

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`
- **Applies to**: All `/ai/*` endpoints

## Security Notes

- API keys stored only in environment variables
- Request validation on all endpoints
- Rate limiting prevents abuse
- No sensitive data logged
- HTTPS recommended for production

## Contributing

When adding new features:
1. Add types to [types.ts](types.ts) and [server/types.ts](server/types.ts)
2. Implement service methods in both Gemini and OpenAI providers
3. Create API route in [server/routes/aiRoutes.ts](server/routes/aiRoutes.ts)
4. Add frontend hook in [hooks/useAI.ts](hooks/useAI.ts)
5. Create React component if needed
6. Update documentation

## License

Same as AI Studio project

## Support

For issues or questions:
1. Check [server/README.md](server/README.md) for backend docs
2. Check [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) for frontend examples
3. Review error messages and logs
4. Verify API keys and configuration
