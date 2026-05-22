/**
 * Custom React Hooks
 * Handles state management and API interactions
 */

import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { healthGoalsAPI } from "../services/api";

/**
 * Hook for managing health goals data
 */
export function useHealthGoals() {
  const queryClient = useQueryClient();

  // Default params
  const defaultPage = 1;
  const defaultLimit = 10;

  const fetchGoals = async ({ queryKey }) => {
    const [, page = defaultPage, filters = {}] = queryKey;
    const res = await healthGoalsAPI.getGoals(page, defaultLimit, filters);
    return res;
  };

  const {
    data,
    isLoading: loading,
    isError: error,
    refetch,
  } = useQuery({
    queryKey: ["healthGoals", defaultPage, {}],
    queryFn: fetchGoals,
    keepPreviousData: true,
    staleTime: 1000 * 60, // 1 minute
  });

  // Backwards-compatible loader used by existing components
  const loadGoals = async (page = defaultPage, filters = {}) => {
    return queryClient.fetchQuery({
      queryKey: ["healthGoals", page, filters],
      queryFn: fetchGoals,
      keepPreviousData: true,
      staleTime: 1000 * 60,
    });
  };

  const createMutation = useMutation({
    mutationFn: (newGoal) => healthGoalsAPI.createGoal(newGoal),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["healthGoals"] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => healthGoalsAPI.updateGoal(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["healthGoals"] }),
  });

  const patchMutation = useMutation({
    mutationFn: ({ id, updates }) => healthGoalsAPI.patchGoal(id, updates),
    onSuccess: (res) => {
      // Optimistically update single item in cache if present
      queryClient.setQueryData({ queryKey: ["healthGoals"] }, (old) => {
        if (!old) return old;
        const updated = (old.data || []).map((g) =>
          g.id === res.data?.id ? res.data : g,
        );
        return { ...old, data: updated };
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => healthGoalsAPI.deleteGoal(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["healthGoals"] }),
  });

  return {
    goals: data?.data || [],
    pagination: data?.pagination || {},
    loading,
    error: error ? true : false,
    refetch,
    createGoal: createMutation.mutateAsync,
    updateGoal: (id, payload) =>
      updateMutation.mutateAsync({ id, data: payload }),
    patchGoal: (id, updates) => patchMutation.mutateAsync({ id, updates }),
    deleteGoal: deleteMutation.mutateAsync,
    loadGoals,
  };
}

/**
 * Hook for fetching single goal
 */
export function useGoal(goalId) {
  const {
    data,
    isLoading: loading,
    isError: error,
    refetch,
  } = useQuery({
    queryKey: ["healthGoal", goalId],
    queryFn: () => healthGoalsAPI.getGoal(goalId),
    enabled: !!goalId,
  });

  return {
    goal: data?.data || null,
    loading,
    error: error ? true : false,
    refetch,
  };
}

/**
 * Hook for statistics
 */
export function useStatistics() {
  const {
    data,
    isLoading: loading,
    isError: error,
    refetch,
  } = useQuery({
    queryKey: ["healthGoals", "statistics"],
    queryFn: () => healthGoalsAPI.getStatistics(),
  });

  return {
    stats: data?.data || null,
    loading,
    error: error ? true : false,
    refetch,
  };
}

/**
 * Hook for async operations (create, update, delete)
 */
export function useAsync(asyncFunction, immediate = true) {
  const [status, setStatus] = useState("idle");
  const [value, setValue] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setStatus("pending");
      setValue(null);
      setError(null);

      try {
        const response = await asyncFunction(...args);
        setValue(response);
        setStatus("success");
        return response;
      } catch (err) {
        setError(err);
        setStatus("error");
        throw err;
      }
    },
    [asyncFunction],
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { execute, status, value, error };
}
