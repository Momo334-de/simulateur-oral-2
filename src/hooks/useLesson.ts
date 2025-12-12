import { useEffect, useState } from 'react';
import { mockLesson } from '../lib/mockData';
import type { Lesson } from '../types';

export function useLesson(moduleId: string, lessonId: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    const loadLesson = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 600));
        setLesson({ ...mockLesson, id: lessonId, moduleId });
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    loadLesson();
  }, [moduleId, lessonId]);

  return { lesson, isLoading, error };
}
