import { GeminiService } from './geminiService';
import { OpenAIService } from './openaiService';
import {
  AIServiceConfig,
  ExplanationRequest,
  ExplanationResponse,
  QuestionGenerationRequest,
  QuestionGenerationResponse,
  EssayScoringRequest,
  EssayScoringResponse,
} from '../types';

export class AIService {
  private service: GeminiService | OpenAIService;

  constructor(config: AIServiceConfig) {
    if (config.provider === 'gemini') {
      this.service = new GeminiService(config);
    } else if (config.provider === 'openai') {
      this.service = new OpenAIService(config);
    } else {
      throw new Error(`Unsupported AI provider: ${config.provider}`);
    }
  }

  async explainConcept(request: ExplanationRequest): Promise<ExplanationResponse> {
    return this.service.explainConcept(request);
  }

  async generateQuestions(
    request: QuestionGenerationRequest
  ): Promise<QuestionGenerationResponse> {
    return this.service.generateQuestions(request);
  }

  async scoreEssay(request: EssayScoringRequest): Promise<EssayScoringResponse> {
    return this.service.scoreEssay(request);
  }

  async *explainConceptStream(request: ExplanationRequest) {
    yield* this.service.explainConceptStream(request);
  }
}

let aiServiceInstance: AIService | null = null;

export function initializeAIService(config: AIServiceConfig): AIService {
  aiServiceInstance = new AIService(config);
  return aiServiceInstance;
}

export function getAIService(): AIService {
  if (!aiServiceInstance) {
    throw new Error('AI Service not initialized. Call initializeAIService first.');
  }
  return aiServiceInstance;
}
