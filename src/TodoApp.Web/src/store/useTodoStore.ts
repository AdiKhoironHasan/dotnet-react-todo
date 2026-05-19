import { create } from 'zustand';

import type { TodoResponse } from '@/types/api';

type FilterType = 'all' | 'active' | 'completed';

interface TodoStore {
  filter: FilterType;
  isDialogOpen: boolean;
  editingTodo: TodoResponse | null;
  setFilter: (filter: FilterType) => void;
  openDialog: () => void;
  closeDialog: () => void;
  setEditingTodo: (todo: TodoResponse | null) => void;
}

export const useTodoStore = create<TodoStore>()((set) => ({
  filter: 'all',
  isDialogOpen: false,
  editingTodo: null,
  setFilter: (filter) => set({ filter }),
  openDialog: () => set({ isDialogOpen: true }),
  closeDialog: () => set({ isDialogOpen: false, editingTodo: null }),
  setEditingTodo: (todo) => set({ editingTodo: todo }),
}));
