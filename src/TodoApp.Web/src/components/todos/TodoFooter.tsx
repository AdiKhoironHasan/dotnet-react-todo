import { Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useTodos } from '@/hooks/useTodos';
import { useClearCompleted } from '@/hooks/useTodos';

export function TodoFooter() {
  const { data: todos } = useTodos();
  const { mutate: clearCompleted, isPending } = useClearCompleted();

  if (!todos) return null;

  const activeCount = todos.filter((t) => !t.isCompleted).length;
  const completedCount = todos.filter((t) => t.isCompleted).length;

  return (
    <div className="flex items-center justify-between border-t bg-card px-4 py-3">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-sm text-muted-foreground">
            {activeCount} {activeCount === 1 ? 'item' : 'items'} left
          </span>
        </div>
        {completedCount > 0 && (
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-muted-foreground/50" />
            <span className="text-sm text-muted-foreground">
              {completedCount} completed
            </span>
          </div>
        )}
      </div>
      <Button
        variant="outline"
        size="sm"
        disabled={completedCount === 0 || isPending}
        onClick={() => clearCompleted()}
        className="gap-2"
      >
        <Trash2 className="h-3.5 w-3.5" />
        Clear Completed
      </Button>
    </div>
  );
}
