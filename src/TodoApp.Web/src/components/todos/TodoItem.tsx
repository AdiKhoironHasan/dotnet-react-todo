import { Pencil, Trash2 } from 'lucide-react';

import type { TodoResponse } from '@/types/api';

import { Checkbox } from '@/components/ui/checkbox';
import { useDeleteTodo, useToggleTodo } from '@/hooks/useTodos';
import { cn } from '@/lib/utils';
import { useTodoStore } from '@/store/useTodoStore';

interface TodoItemProps {
  todo: TodoResponse;
}

const priorityStyles: Record<string, string> = {
  High: 'bg-red-50 text-red-600 border-red-200',
  Medium: 'bg-yellow-50 text-yellow-600 border-yellow-200',
  Low: 'bg-green-50 text-green-600 border-green-200',
};

const priorityLabel: Record<string, string> = {
  High: 'High',
  Medium: 'Med',
  Low: 'Low',
};

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return '1d ago';
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export function TodoItem({ todo }: Readonly<TodoItemProps>) {
  const { mutate: toggleTodo } = useToggleTodo();
  const { mutate: deleteTodo } = useDeleteTodo();
  const { openDialog, setEditingTodo } = useTodoStore();

  const handleEdit = () => {
    setEditingTodo(todo);
    openDialog();
  };

  return (
    <div
      className={cn(
        'group flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md',
        todo.isCompleted && 'opacity-60',
      )}
    >
      <Checkbox
        checked={todo.isCompleted}
        onCheckedChange={() => toggleTodo({ id: todo.id, isCompleted: !todo.isCompleted })}
        className="h-5 w-5 flex-shrink-0"
      />
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-sm font-medium transition-all',
            todo.isCompleted && 'text-muted-foreground line-through',
          )}
        >
          {todo.task}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: todo.category.color }}
            />
            <span className="text-xs text-muted-foreground">{todo.category.name}</span>
          </div>
          <span className="text-muted-foreground/50">•</span>
          <span className="text-xs text-muted-foreground">
            {formatRelativeTime(todo.createdAt)}
          </span>
        </div>
      </div>
      <span
        className={cn(
          'rounded-full border px-2.5 py-0.5 text-xs font-semibold',
          priorityStyles[todo.priority],
        )}
      >
        {priorityLabel[todo.priority]}
      </span>
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={handleEdit}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-destructive transition-colors hover:bg-destructive/10"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
