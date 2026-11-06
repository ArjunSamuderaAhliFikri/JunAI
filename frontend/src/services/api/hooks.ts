/** @format */

import { useState, useEffect, useCallback, useRef } from 'react';
import { ApiError, parseApiError } from './errors';

export interface UseApiQueryOptions<T> {
  enabled?: boolean;
  initialData?: T;
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
}

export interface UseApiQueryResult<T> {
  data: T | undefined;
  loading: boolean;
  error: ApiError | null;
  errorMessage: string | null;
  refetch: () => Promise<T | undefined>;
  setData: React.Dispatch<React.SetStateAction<T | undefined>>;
}

/**
 * Reusable React Hook for fetching data from backend API with complete state lifecycle.
 */
export function useApiQuery<T>(
  queryFn: (signal?: AbortSignal) => Promise<T>,
  deps: React.DependencyList = [],
  options: UseApiQueryOptions<T> = {}
): UseApiQueryResult<T> {
  const { enabled = true, initialData, onSuccess, onError } = options;

  const [data, setData] = useState<T | undefined>(initialData);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<ApiError | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const execute = useCallback(async (): Promise<T | undefined> => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await queryFn(controller.signal);
      setData(result);
      if (onSuccess) {
        onSuccess(result);
      }
      return result;
    } catch (err: unknown) {
      // Ignore abort errors from re-renders
      if (err instanceof DOMException && err.name === 'AbortError') {
        return undefined;
      }

      const standardError = parseApiError(err);
      setError(standardError);
      if (onError) {
        onError(standardError);
      }
      return undefined;
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (enabled) {
      execute();
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, execute]);

  return {
    data,
    loading,
    error,
    errorMessage: error?.userMessage ?? null,
    refetch: execute,
    setData,
  };
}

export interface UseApiMutationOptions<TData, TVariables> {
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: ApiError, variables: TVariables) => void;
}

export interface UseApiMutationResult<TData, TVariables> {
  mutate: (variables: TVariables) => Promise<TData>;
  data: TData | undefined;
  loading: boolean;
  error: ApiError | null;
  errorMessage: string | null;
  reset: () => void;
}

/**
 * Reusable React Hook for creating, updating, deleting or performing mutations via API.
 */
export function useApiMutation<TData = any, TVariables = any>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options: UseApiMutationOptions<TData, TVariables> = {}
): UseApiMutationResult<TData, TVariables> {
  const { onSuccess, onError } = options;

  const [data, setData] = useState<TData | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ApiError | null>(null);

  const reset = useCallback(() => {
    setData(undefined);
    setLoading(false);
    setError(null);
  }, []);

  const mutate = useCallback(
    async (variables: TVariables): Promise<TData> => {
      setLoading(true);
      setError(null);

      try {
        const result = await mutationFn(variables);
        setData(result);
        if (onSuccess) {
          onSuccess(result, variables);
        }
        return result;
      } catch (err: unknown) {
        const standardError = parseApiError(err);
        setError(standardError);
        if (onError) {
          onError(standardError, variables);
        }
        throw standardError;
      } finally {
        setLoading(false);
      }
    },
    [mutationFn, onSuccess, onError]
  );

  return {
    mutate,
    data,
    loading,
    error,
    errorMessage: error?.userMessage ?? null,
    reset,
  };
}
