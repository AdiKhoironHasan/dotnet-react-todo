import type {
  TodoResponse,
  CreateTodoRequest,
  UpdateTodoRequest,
  ClearCompletedResponse,
} from '@/types/api';

import axiosInstance from '@/api/axiosInstance';

export const todosApi = {
  getAll: async (): Promise<TodoResponse[]> => {
    const { data } = await axiosInstance.get<TodoResponse[]>('/todos');
    return data;
  },

  getById: async (id: number): Promise<TodoResponse> => {
    const { data } = await axiosInstance.get<TodoResponse>(`/todos/${id}`);
    return data;
  },

  create: async (payload: CreateTodoRequest): Promise<TodoResponse> => {
    const { data } = await axiosInstance.post<TodoResponse>('/todos', payload);
    return data;
  },

  update: async (id: number, payload: UpdateTodoRequest): Promise<void> => {
    await axiosInstance.put(`/todos/${id}`, payload);
  },

  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/todos/${id}`);
  },

  toggle: async (id: number, isCompleted: boolean): Promise<void> => {
    await axiosInstance.patch(`/todos/${id}`, { isCompleted });
  },

  clearCompleted: async (): Promise<ClearCompletedResponse> => {
    const { data } = await axiosInstance.delete<ClearCompletedResponse>('/todos/completed');
    return data;
  },
};
