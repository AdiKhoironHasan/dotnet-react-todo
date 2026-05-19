import { ListTodo, Plus, Search, LogOut, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSignOut } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/useAuthStore';
import { useTodoStore } from '@/store/useTodoStore';

export function Header() {
  const { openDialog } = useTodoStore();
  const user = useAuthStore((s) => s.user);
  const signOut = useSignOut();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <ListTodo className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Todo App</h1>
            <p className="text-xs text-muted-foreground">
              Manage your tasks efficiently
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="h-9 w-64 rounded-md border border-input bg-transparent pl-9 pr-4 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
          <Button onClick={openDialog} className="gap-2">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Todo</span>
          </Button>
          {user && (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                  <User className="h-4 w-4 text-secondary-foreground" />
                </div>
                <span className="text-sm font-medium hidden md:inline">{user.name}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => signOut.mutate()}
                disabled={signOut.isPending}
                className="h-8 w-8"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
