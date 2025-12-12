import OpenAI from 'openai';
import {
  ExplanationRequest,
  ExplanationResponse,
  QuestionGenerationRequest,
  QuestionGenerationResponse,
  EssayScoringRequest,
  EssayScoringResponse,
  AIServiceConfig,
} from '../types';

export class OpenAIService {
  private client: OpenAI;
  private model: string;
  private temperature: number;
  private maxTokens: number;

  constructor(config: AIServiceConfig) {
    this.client = new OpenAI({ apiKey: config.apiKey });
    this.model = config.model || 'gpt-4o-mini';
    this.temperature = config.temperature ?? 0.7;
    this.maxTokens = config.maxTokens ?? 2048;
  }

  async explainConcept(request: ExplanationRequest): Promise<ExplanationResponse> {
    const prompt = `
You are an expert educational tutor. Explain the following concept clearly and with examples.

Module: ${request.module}
Lesson: ${request.lesson}
Question: ${request.question}
${request.context ? `Additional Context: ${request.context}` : ''}

Provide:
1. A clear explanation (2-3 paragraphs)
2. 2-3 practical examples
3. 2-3 related concepts to explore

Format your response as JSON with keys: explanation, examples (array), relatedConcepts (array)
`;

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: this.temperature,
      max_tokens: this.maxTokens,
    });

    const text = response.choices[0]?.message?.content || '';

    try {
      const parsed = JSON.parse(text);
      return {
        explanation: parsed.explanation || text,
        examples: parsed.examples || [],
        relatedConcepts: parsed.relatedConcepts || [],
      };
    } catch {
      return {
        explanation: text,
        examples: [],
        relatedConcepts: [],
      };
    }
  }

  async generateQuestions(
    request: QuestionGenerationRequest
  ): Promise<QuestionGenerationResponse> {
    const count = request.count || 3;
    const prompt = `
You are an expert curriculum designer. Generate ${count} educational questions.

Module: ${request.module}
Lesson: ${request.lesson}
Difficulty: ${request.difficulty}
Question Type: ${request.type === 'mcq' ? 'Multiple Choice Questions' : 'Essay Questions'}

For MCQ questions, generate 4 options with one correct answer.
For essay questions, provide a rubric with 3-4 criteria.

Return a JSON object with:
{
  "questions": [
    For MCQ: {"id": "q1", "type": "mcq", "question": "...", "options": [{"id": "a", "text": "...", "isCorrect": true}], "explanation": "..."},
    For Essay: {"id": "q1", "type": "essay", "question": "...", "rubric": [{"name": "...", "maxScore": 5, "description": "..."}], "expectedPoints": ["..."]}
  ]
}
`;

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: this.temperature,
      max_tokens: this.maxTokens,
    });

    const text = response.choices[0]?.message?.content || '';

    try {
      const parsed = JSON.parse(text);
      return {
        questions: parsed.questions || [],
        metadata: {
          module: request.module,
          lesson: request.lesson,
          difficulty: request.difficulty,
          generatedAt: new Date().toISOString(),
        },
      };
    } catch {
      return {
        questions: [],
        metadata: {
          module: request.module,
          lesson: request.lesson,
          difficulty: request.difficulty,
          generatedAt: new Date().toISOString(),
        },
      };
    }
  }

  async scoreEssay(request: EssayScoringRequest): Promise<EssayScoringResponse> {
    const rubricJson = JSON.stringify(request.rubric, null, 2);
    const prompt = `
You are an expert essay grader. Score the following essay based on the rubric provided.

Question: ${request.question}
${request.context ? `Context: ${request.context}` : ''}

Essay:
${request.essay}

Rubric:
${rubricJson}

For each criterion in the rubric, provide a score and feedback.

Return a JSON object with:
{
  "scores": [
    {"criterionName": "...", "score": X, "maxScore": Y, "feedback": "..."}
  ],
  "totalScore": Z,
  "maxTotalScore": W,
  "overallFeedback": "...",
  "suggestions": ["...", "..."]
}
`;

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: this.temperature,
      max_tokens: this.maxTokens,
    });

    const text = response.choices[0]?.message?.content || '';

    try {
      const parsed = JSON.parse(text);
      return {
        scores: parsed.scores || [],
        totalScore: parsed.totalScore || 0,
        maxTotalScore: parsed.maxTotalScore || 0,
        overallFeedback: parsed.overallFeedback || '',
        suggestions: parsed.suggestions || [],
      };
    } catch {
      return {
        scores: [],
        totalScore: 0,
        maxTotalScore: 0,
        overallFeedback: text,
        suggestions: [],
      };
    }
  }

  async *explainConceptStream(request: ExplanationRequest) {
    const prompt = `
You are an expert educational tutor. Explain the following concept clearly and with examples.

Module: ${request.module}
Lesson: ${request.lesson}
Question: ${request.question}
${request.context ? `Additional Context: ${request.context}` : ''}

Provide a clear explanation with examples and related concepts.
`;

    const stream = await this.client.chat.completions.create({
      model: this.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: this.temperature,
      max_tokens: this.maxTokens,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        yield content;
      }
    }
  }
}
