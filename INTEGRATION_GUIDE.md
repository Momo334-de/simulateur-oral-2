# AI Tutoring Services Integration Guide

This guide explains how to integrate the AI tutoring services into your application components.

## Quick Start

### 1. Using AI Hooks in Components

#### Concept Explanation

```typescript
import { useExplainConcept } from '../hooks/useAI';

function MyLessonComponent() {
  const { loading, error, data, explain } = useExplainConcept();
  
  const handleAsk = async () => {
    await explain(
      'Biologie',
      'Photosynthèse',
      'How does light-dependent reaction work?',
      'For 2AC level'
    );
  };

  return (
    <div>
      <button onClick={handleAsk} disabled={loading}>
        {loading ? 'Loading...' : 'Get Explanation'}
      </button>
      {error && <p className="text-red-600">{error}</p>}
      {data && <p className="text-blue-600">{data.explanation}</p>}
    </div>
  );
}
```

#### Streaming Explanation

```typescript
import { useExplainConceptStream } from '../hooks/useAI';

function StreamingExplanation() {
  const { loading, error, data, explainStream } = useExplainConceptStream();
  
  const handleStream = async () => {
    await explainStream(
      'Biologie',
      'Respiration cellulaire',
      'Explain the Krebs cycle step by step'
    );
  };

  return (
    <div>
      <button onClick={handleStream}>Stream Explanation</button>
      <div className="explanation-container">
        {data && data.split('\n').map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}
```

#### Question Generation

```typescript
import { useGenerateQuestions } from '../hooks/useAI';

function PracticeQuestions() {
  const { loading, data, generateQuestions } = useGenerateQuestions();
  
  const handleGenerate = async () => {
    const result = await generateQuestions(
      'Biologie',
      'Génétique',
      'medium',
      'mcq',
      5
    );
    
    // result.questions contains generated questions
  };

  return (
    <div>
      <button onClick={handleGenerate}>Generate 5 Questions</button>
      {data?.questions.map(q => (
        <div key={q.id}>
          <p>{q.question}</p>
          {'options' in q && (
            <ul>
              {q.options.map(opt => (
                <li key={opt.id}>{opt.text}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
```

#### Essay Scoring

```typescript
import { useScoreEssay } from '../hooks/useAI';

function EssayReview() {
  const { loading, data, scoreEssay } = useScoreEssay();
  const [essay, setEssay] = useState('');
  
  const rubric = [
    { name: 'Scientific Accuracy', maxScore: 5, description: 'Correctness of content' },
    { name: 'Structure', maxScore: 3, description: 'Organization' },
    { name: 'Writing Quality', maxScore: 2, description: 'Grammar and clarity' }
  ];
  
  const handleReview = async () => {
    await scoreEssay(
      essay,
      'Discuss the role of mitochondria in ATP production',
      rubric,
      '2AC Biology essay'
    );
  };

  return (
    <div>
      <textarea 
        value={essay}
        onChange={e => setEssay(e.target.value)}
        placeholder="Paste student essay here..."
      />
      <button onClick={handleReview} disabled={loading}>
        {loading ? 'Reviewing...' : 'Review Essay'}
      </button>
      {data && (
        <div>
          <h3>Score: {data.totalScore}/{data.maxTotalScore}</h3>
          <p>{data.overallFeedback}</p>
          {data.suggestions.map((s, i) => (
            <p key={i}>• {s}</p>
          ))}
        </div>
      )}
    </div>
  );
}
```

### 2. Using Pre-built Components

#### Lesson Context with AI

```typescript
import { AILessonContext } from '../components/AILessonContext';

function LessonPage() {
  return (
    <div>
      <h1>Photosynthesis</h1>
      <p>Content of the lesson...</p>
      
      <AILessonContext 
        module="Biologie"
        lesson="Photosynthèse"
        level="2AC"
      />
    </div>
  );
}
```

#### Essay Feedback Component

```typescript
import { AIEssayFeedback } from '../components/AIEssayFeedback';

function EssaySubmission() {
  const rubric = [
    { name: 'Content', maxScore: 10, description: 'Scientific accuracy' },
    { name: 'Organization', maxScore: 5, description: 'Structure and flow' }
  ];
  
  return (
    <div>
      <h2>Submit Your Essay</h2>
      <textarea id="essay" placeholder="Write your essay..." />
      
      <AIEssayFeedback
        essay={document.getElementById('essay')?.value || ''}
        question="Explain the role of enzymes in digestion"
        rubric={rubric}
        context="3AC Biology"
        onFeedbackReceived={(feedback) => {
          console.log('Feedback received:', feedback);
        }}
      />
    </div>
  );
}
```

#### Question Generator Component

```typescript
import { AIQuestionGenerator } from '../components/AIQuestionGenerator';

function PracticeBuilder() {
  return (
    <div>
      <h2>Build Your Practice Set</h2>
      
      <AIQuestionGenerator
        module="Géologie"
        lesson="Tectonique des plaques"
        onQuestionGenerated={(questions) => {
          // Handle generated questions
          console.log('Questions:', questions);
        }}
      />
    </div>
  );
}
```

#### Admin Question Editor

```typescript
import { AdminQuestionEditor } from '../components/AdminQuestionEditor';

function AdminPanel() {
  const handleSave = (question) => {
    // Save to database
    console.log('Saving question:', question);
    // POST to your database endpoint
  };
  
  return (
    <AdminQuestionEditor
      onSaveQuestion={handleSave}
    />
  );
}
```

### 3. Integrating with Zustand Store

```typescript
import { useStore } from './store';

function MyComponent() {
  const { 
    generatedQuestions, 
    setGeneratedQuestions,
    aiExplanations,
    setAIExplanation,
    essayFeedback,
    setEssayFeedback
  } = useStore();
  
  const handleExplain = async () => {
    const { explain } = useExplainConcept();
    const result = await explain(...);
    
    // Store in global state
    setAIExplanation('concept-1', result.explanation);
  };
  
  return (
    <div>
      {/* Use stored values */}
      {aiExplanations['concept-1'] && (
        <p>{aiExplanations['concept-1']}</p>
      )}
    </div>
  );
}
```

## Environment Configuration

### Development

The Vite dev server automatically proxies `/api` requests to `http://localhost:3001`:

```typescript
// This request is automatically proxied
fetch('/api/ai/explain', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ module, lesson, question })
})
```

### Production

Ensure your production server:
1. Has the Express backend running on port 3001 (or configured port)
2. Routes `/api` requests to the backend
3. Sets proper CORS headers

## Advanced Usage

### Custom Streaming Handler

```typescript
async function customStreamHandler(module, lesson, question) {
  const response = await fetch('/api/ai/explain-stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ module, lesson, question })
  });

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split('\n');

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        try {
          const event = JSON.parse(line.slice(6));
          // Handle streaming event
          updateUI(event.content);
        } catch {}
      }
    }
  }
}
```

### Error Handling

```typescript
const { explain } = useExplainConcept();

try {
  const result = await explain('Biologie', 'Genetique', 'What is DNA?');
  // Use result
} catch (err) {
  console.error('Explanation failed:', err);
  showErrorToast('Failed to generate explanation. Please try again.');
}
```

### Caching Strategy

Results are automatically cached by the backend for 5 minutes. To clear cache (if needed):

```typescript
// Frontend can't directly clear backend cache
// But the backend will automatically manage it

// For client-side caching in React:
import { useMemo } from 'react';

function CachedExplanation({ module, lesson, question }) {
  const cachedResult = useMemo(() => {
    return localStorage.getItem(`explain-${module}-${lesson}-${question}`);
  }, [module, lesson, question]);

  // Use cachedResult or fetch new
}
```

## Performance Tips

1. **Use Streaming** for long explanations
2. **Batch Requests** when generating multiple questions
3. **Cache Responses** locally when appropriate
4. **Lazy Load** AI features to reduce initial page load
5. **Debounce** user input in real-time scenarios

## Troubleshooting

### "API Connection Failed"

1. Ensure backend is running: `npm run dev:server`
2. Check `.env.local` has valid API keys
3. Verify port 3001 is accessible
4. Check browser console for CORS errors

### "Rate Limited"

- Wait 15 minutes or
- Reduce request frequency or
- Increase limit in server config

### "Invalid Response"

- Check API provider (OpenAI vs Gemini)
- Verify API key is valid
- Check request format matches schema
- Review server logs

## API Reference Summary

### Hooks

- `useExplainConcept()` - Get explanation
- `useExplainConceptStream()` - Stream explanation
- `useGenerateQuestions()` - Generate practice questions
- `useScoreEssay()` - Get essay feedback
- `useAIHealthCheck()` - Check backend health

### Components

- `<AIExplanation />` - Explanation UI
- `<AIQuestionGenerator />` - Question generation UI
- `<AIEssayFeedback />` - Essay scoring UI
- `<AILessonContext />` - Complete lesson assistant
- `<AdminQuestionEditor />` - Admin question management

## Next Steps

1. Start backend: `npm run dev:server`
2. Start frontend: `npm run dev`
3. Add components to your pages
4. Configure API keys in `.env.local`
5. Test endpoints using the provided components
6. Integrate into your lesson/essay flows
7. Customize styling and behavior as needed
