import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { UpdateTodoRequest } from '@/types/api';

import { todosApi } from '@/api/todos';

const TODO_KEYS = {
  all: ['todos'] as const,
  detail: (id: number) => ['todos', id] as const,
};

export function useTodos() {
  return useQuery({
    queryKey: TODO_KEYS.all,
    queryFn: todosApi.getAll,
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: todosApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.all });
    },
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateTodoRequest) => todosApi.update(payload.id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.all });
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: todosApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.all });
    },
  });
}

export function useToggleTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isCompleted }: { id: number; isCompleted: boolean }) =>
      todosApi.toggle(id, isCompleted),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.all });
    },
  });
}

export function useClearCompleted() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: todosApi.clearCompleted,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.all });
    },
  });
}
