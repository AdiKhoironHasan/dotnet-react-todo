import { Loader2, ClipboardList } from 'lucide-react';

import { TodoItem } from './TodoItem';

import { useTodos } from '@/hooks/useTodos';
import { useTodoStore } from '@/store/useTodoStore';

export function TodoList() {
  const { data: todos, isLoading, error } = useTodos();
  const { filter } = useTodoStore();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <p className="text-sm text-destructive">Failed to load tasks</p>
      </div>
    );
  }

  if (!todos || todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <ClipboardList className="h-12 w-12 text-muted-foreground/50" />
        <p className="mt-4 text-sm font-medium text-muted-foreground">No tasks yet</p>
        <p className="text-xs text-muted-foreground">Click "Add Todo" to create your first task</p>
      </div>
    );
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  if (filteredTodos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-sm text-muted-foreground">No {filter} tasks found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
