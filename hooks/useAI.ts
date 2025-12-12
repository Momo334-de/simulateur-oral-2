import { useState, useCallback, useEffect } from 'react';
import { DifficultyLevel, QuestionType, RubricCriterion } from '../types';

interface UseAIState {
  loading: boolean;
  error: string | null;
  data: any;
}

const API_BASE = '/api';

export function useExplainConcept() {
  const [state, setState] = useState<UseAIState>({
    loading: false,
    error: null,
    data: null,
  });

  const explain = useCallback(
    async (module: string, lesson: string, question: string, context?: string) => {
      setState({ loading: true, error: null, data: null });

      try {
        const response = await fetch(`${API_BASE}/ai/explain`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ module, lesson, question, context }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`);
        }

        const data = (await response.json()) as ExplanationResponse;
        setState({ loading: false, error: null, data });
        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setState({ loading: false, error: errorMessage, data: null });
        throw err;
      }
    },
    []
  );

  return { ...state, explain };
}

export function useExplainConceptStream() {
  const [state, setState] = useState<UseAIState>({
    loading: false,
    error: null,
    data: '',
  });

  const explainStream = useCallback(
    async (module: string, lesson: string, question: string, context?: string) => {
      setState({ loading: true, error: null, data: '' });

      try {
        const response = await fetch(`${API_BASE}/ai/explain-stream`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ module, lesson, question, context }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error('No response body');

        const decoder = new TextDecoder();
        let fullText = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6).trim();
              if (data && data !== '[DONE]') {
                try {
                  const parsed = JSON.parse(data);
                  fullText += parsed.content || '';
                  setState((prev) => ({
                    ...prev,
                    data: fullText,
                  }));
                } catch {
                }
              }
            }
          }
        }

        setState({ loading: false, error: null, data: fullText });
        return fullText;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setState({ loading: false, error: errorMessage, data: '' });
        throw err;
      }
    },
    []
  );

  return { ...state, explainStream };
}

export function useGenerateQuestions() {
  const [state, setState] = useState<UseAIState>({
    loading: false,
    error: null,
    data: null,
  });

  const generateQuestions = useCallback(
    async (
      module: string,
      lesson: string,
      difficulty: DifficultyLevel,
      type: QuestionType,
      count?: number
    ) => {
      setState({ loading: true, error: null, data: null });

      try {
        const response = await fetch(`${API_BASE}/ai/generate-questions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            module,
            lesson,
            difficulty,
            type,
            count,
          }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`);
        }

        const data = (await response.json()) as QuestionGenerationResponse;
        setState({ loading: false, error: null, data });
        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setState({ loading: false, error: errorMessage, data: null });
        throw err;
      }
    },
    []
  );

  return { ...state, generateQuestions };
}

export function useScoreEssay() {
  const [state, setState] = useState<UseAIState>({
    loading: false,
    error: null,
    data: null,
  });

  const scoreEssay = useCallback(
    async (essay: string, question: string, rubric: RubricCriterion[], context?: string) => {
      setState({ loading: true, error: null, data: null });

      try {
        const response = await fetch(`${API_BASE}/ai/score-essay`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            essay,
            question,
            rubric,
            context,
          }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`);
        }

        const data = (await response.json()) as EssayScoringResponse;
        setState({ loading: false, error: null, data });
        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setState({ loading: false, error: errorMessage, data: null });
        throw err;
      }
    },
    []
  );

  return { ...state, scoreEssay };
}

export function useAIHealthCheck() {
  const [isHealthy, setIsHealthy] = useState(false);
  const [provider, setProvider] = useState<string | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch(`${API_BASE}/ai/health`);
        if (response.ok) {
          const data = await response.json();
          setIsHealthy(true);
          setProvider(data.provider);
        } else {
          setIsHealthy(false);
        }
      } catch {
        setIsHealthy(false);
      }
    };

    checkHealth();
  }, []);

  return { isHealthy, provider };
}
