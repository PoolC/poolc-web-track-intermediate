import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api.ts';
import type {
  Todo,
  CreateTodoData,
  UpdateTodoData,
  TodoQueryParams,
  TodosResponse,
  TodoStats,
} from '@/types/todo.ts';

export function useTodos(params: TodoQueryParams = {}) {
  return useQuery<TodosResponse>({
    queryKey: ['todos', params],
    queryFn: async () => {
      const response = await api.get('/todos', { params });
      return response.data;
    },
  });
}

export function useTodo(id: number) {
  return useQuery<{ data: Todo }>({
    queryKey: ['todo', id],
    queryFn: async () => {
      const response = await api.get(`/todos/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useTodoStats() {
  return useQuery<{ data: TodoStats }>({
    queryKey: ['todoStats'],
    queryFn: async () => {
      const response = await api.get('/todos/stats');
      return response.data;
    },
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateTodoData) => {
      const response = await api.post('/todos', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      queryClient.invalidateQueries({ queryKey: ['todoStats'] });
    },
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateTodoData }) => {
      const response = await api.patch(`/todos/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      queryClient.invalidateQueries({ queryKey: ['todoStats'] });
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await api.delete(`/todos/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      queryClient.invalidateQueries({ queryKey: ['todoStats'] });
    },
  });
}
