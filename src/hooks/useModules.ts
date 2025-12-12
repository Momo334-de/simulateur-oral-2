import { useEffect, useState } from 'react';
import { useAppStore } from '../store';
import { mockModules } from '../lib/mockData';
import type { Module } from '../types';

export function useModules() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const modules = useAppStore((state) => state.modules);
  const fetchModules = useAppStore((state) => state.fetchModules);

  useEffect(() => {
    const loadModules = async () => {
      try {
        setIsLoading(true);
        // Use mock data for now
        await new Promise((resolve) => setTimeout(resolve, 800));
        useAppStore.setState({ modules: mockModules });
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    loadModules();
  }, []);

  return { modules, isLoading, error, refetch: fetchModules };
}

export function useModule(id: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [module, setModule] = useState<Module | null>(null);

  useEffect(() => {
    const loadModule = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        const found = mockModules.find((m) => m.id === id);
        setModule(found || null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    loadModule();
  }, [id]);

  return { module, isLoading, error };
}
