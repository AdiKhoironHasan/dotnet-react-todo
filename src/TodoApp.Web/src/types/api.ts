export interface TodoCategory {
  name: string;
  color: string;
}

export interface TodoResponse {
  id: number;
  task: string;
  isCompleted: boolean;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
  category: TodoCategory;
}

export interface CreateTodoRequest {
  task: string;
  priority: 'Low' | 'Medium' | 'High';
  category: TodoCategory;
}

export interface UpdateTodoRequest {
  id: number;
  task: string;
  priority: 'Low' | 'Medium' | 'High';
  category: TodoCategory;
}

export interface ClearCompletedResponse {
  count: number;
  message: string;
}

export interface ApiError {
  type: string;
  title: string;
  status: number;
  errors?: Record<string, string[]>;
}
