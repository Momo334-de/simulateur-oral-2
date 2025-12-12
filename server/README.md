# AI Tutoring Backend Service

This is an Express.js backend service that provides AI-powered educational features using either OpenAI or Google Gemini APIs.

## Features

- **Concept Explanation**: AI-powered explanations of educational concepts with examples
- **Question Generation**: Automatic generation of practice questions (MCQ or essay)
- **Essay Scoring**: Rubric-based essay evaluation with feedback
- **Streaming Support**: Real-time streaming of explanations
- **Rate Limiting**: Built-in rate limiting (100 requests per 15 minutes)
- **Caching**: Intelligent caching of recent results (5-minute TTL)
- **Provider Agnostic**: Seamless switching between OpenAI and Gemini

## Prerequisites

- Node.js 16+
- OpenAI API key (if using OpenAI) OR
- Google Gemini API key (if using Gemini)

## Environment Setup

Create a `.env.local` file in the project root:

```env
# Choose provider: 'gemini' or 'openai'
AI_PROVIDER=gemini

# API Keys
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Server Configuration
SERVER_PORT=3001
```

## Installation

```bash
npm install
```

## Running the Server

### Development Mode (with Vite frontend)

```bash
# Terminal 1: Start the backend
npm run dev:server

# Terminal 2: Start the frontend
npm run dev
```

Or use the combined script:

```bash
npm run dev:both
```

### Production Mode

```bash
NODE_ENV=production node --loader ts-node/esm server/index.ts
```

The server will start on `http://localhost:3001` by default.

## API Endpoints

### POST `/ai/explain`

Explain a concept with examples.

**Request:**
```json
{
  "module": "Biologie",
  "lesson": "Respiration cellulaire",
  "question": "What is cellular respiration?",
  "context": "For 2AC level students"
}
```

**Response:**
```json
{
  "explanation": "Detailed explanation...",
  "examples": ["Example 1", "Example 2"],
  "relatedConcepts": ["Concept 1", "Concept 2"]
}
```

### POST `/ai/explain-stream`

Stream an explanation in real-time (Server-Sent Events).

**Request:** Same as `/ai/explain`

**Response:** SSE stream with `text/event-stream` content type

### POST `/ai/generate-questions`

Generate practice questions.

**Request:**
```json
{
  "module": "Biologie",
  "lesson": "Photosynthèse",
  "difficulty": "medium",
  "type": "mcq",
  "count": 3
}
```

**Response:**
```json
{
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "question": "What is the primary product of photosynthesis?",
      "options": [
        {"id": "a", "text": "Glucose", "isCorrect": true},
        {"id": "b", "text": "Chlorophyll", "isCorrect": false}
      ],
      "explanation": "..."
    }
  ],
  "metadata": {
    "module": "Biologie",
    "lesson": "Photosynthèse",
    "difficulty": "medium",
    "generatedAt": "2025-01-01T12:00:00Z"
  }
}
```

### POST `/ai/score-essay`

Score an essay based on a rubric.

**Request:**
```json
{
  "essay": "Student's essay text...",
  "question": "The essay prompt...",
  "rubric": [
    {
      "name": "Scientific Accuracy",
      "maxScore": 5,
      "description": "Correctness of scientific content"
    },
    {
      "name": "Structure",
      "maxScore": 3,
      "description": "Organization and coherence"
    }
  ],
  "context": "For 3AC biology exam"
}
```

**Response:**
```json
{
  "scores": [
    {
      "criterionName": "Scientific Accuracy",
      "score": 4.5,
      "maxScore": 5,
      "feedback": "Excellent understanding with minor gaps..."
    }
  ],
  "totalScore": 7.5,
  "maxTotalScore": 8,
  "overallFeedback": "Strong essay with good structure...",
  "suggestions": [
    "Add more specific examples",
    "Expand on the conclusion"
  ]
}
```

### GET `/ai/health`

Check server health and active provider.

**Response:**
```json
{
  "status": "ok",
  "provider": "gemini",
  "timestamp": "2025-01-01T12:00:00Z"
}
```

## Configuration

### AI Provider Models

**Gemini:**
- Default: `gemini-2.0-flash`
- Custom: Set `model` in AIServiceConfig

**OpenAI:**
- Default: `gpt-4o-mini`
- Custom: Set `model` in AIServiceConfig

### Temperature & Max Tokens

Edit `/server/index.ts` to adjust:
```typescript
initializeAIService({
  provider,
  apiKey,
  temperature: 0.7,      // 0.0 - 1.0 (creativity)
  maxTokens: 2048,       // Max response length
});
```

## Error Handling

All endpoints return structured error responses:

```json
{
  "status": 400,
  "message": "Missing required fields: module, lesson, question",
  "error": "Optional error details"
}
```

## Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`

## Caching

- **TTL**: 5 minutes for successful responses
- **Keys**: Generated from method, URL, and request body
- **Excluded**: Streaming endpoints, essay scoring

## Architecture

```
server/
├── index.ts              # Express app setup
├── types.ts              # TypeScript interfaces
├── services/
│   ├── aiService.ts      # Service factory & coordinator
│   ├── geminiService.ts  # Gemini implementation
│   └── openaiService.ts  # OpenAI implementation
├── routes/
│   └── aiRoutes.ts       # API endpoint handlers
└── middleware/
    ├── cache.ts          # Response caching
    └── validation.ts     # Request validation
```

## Frontend Integration

Use the hooks from `/hooks/useAI.ts`:

```typescript
import { useExplainConcept, useGenerateQuestions, useScoreEssay } from '../hooks/useAI';

// In your component:
const { loading, error, data, explain } = useExplainConcept();
await explain('Biologie', 'Photosynthèse', 'What is photosynthesis?');
```

## Troubleshooting

### API Key Issues

- Ensure `.env.local` has valid API keys
- Check provider is correctly set (`gemini` or `openai`)
- Verify API keys have proper permissions

### Server Not Starting

```bash
# Check port availability
lsof -i :3001

# Kill process using port
kill -9 <PID>
```

### Rate Limit Exceeded

- Wait 15 minutes or
- Reduce request frequency or
- Increase limit in `/server/index.ts`

## Development

### Adding New Endpoints

1. Create handler in `/server/routes/aiRoutes.ts`
2. Add validation middleware if needed
3. Implement in both `GeminiService` and `OpenAIService`
4. Add corresponding frontend hook in `/hooks/useAI.ts`

### Testing Endpoints

```bash
curl -X POST http://localhost:3001/ai/explain \
  -H "Content-Type: application/json" \
  -d '{
    "module": "Biologie",
    "lesson": "Respiration",
    "question": "Explain cellular respiration"
  }'
```

## Performance Notes

- Streaming responses recommended for long explanations
- Cache hits significantly reduce response time
- Rate limiting prevents abuse but allows legitimate use
- Adjust `maxTokens` to control response length and costs

## Security

- Input validation on all endpoints
- Rate limiting prevents DDoS
- No sensitive data in responses
- API keys stored only in environment variables

## License

Same as parent project
