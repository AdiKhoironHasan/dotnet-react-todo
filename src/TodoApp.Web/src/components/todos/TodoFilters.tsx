import type { TodoResponse } from '@/types/api';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTodoStore } from '@/store/useTodoStore';

interface TodoFiltersProps {
  todos: TodoResponse[];
}

export function TodoFilters({ todos }: TodoFiltersProps) {
  const { filter, setFilter } = useTodoStore();

  const activeCount = todos.filter((t) => !t.isCompleted).length;
  const completedCount = todos.filter((t) => t.isCompleted).length;

  return (
    <div className="flex items-center justify-between py-4">
      <Tabs value={filter} onValueChange={(v: string) => setFilter(v as 'all' | 'active' | 'completed')}>
        <TabsList>
          <TabsTrigger value="all">
            All <span className="ml-1.5 text-xs opacity-70">({todos.length})</span>
          </TabsTrigger>
          <TabsTrigger value="active">
            Active <span className="ml-1.5 text-xs opacity-70">({activeCount})</span>
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed <span className="ml-1.5 text-xs opacity-70">({completedCount})</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
