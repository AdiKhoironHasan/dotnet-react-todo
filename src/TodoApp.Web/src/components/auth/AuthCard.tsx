import { ListTodo } from 'lucide-react';
import { type ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface AuthCardProps {
  children: ReactNode;
  iconColor?: string;
  title: string;
  subtitle: ReactNode;
  className?: string;
}

export function AuthCard({ children, iconColor = 'bg-primary', title, subtitle, className }: AuthCardProps) {
  return (
    <div className={cn('min-h-screen bg-background flex items-center justify-center p-4', className)}>
      <div className="w-full max-w-[420px] rounded-xl border bg-card shadow-sm">
        <div className="px-8 pt-8 pb-0">
          <div className="text-center mb-6">
            <div className={cn('inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4', iconColor)}>
              <ListTodo className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="px-8 pb-8 pt-6">{children}</div>
      </div>
    </div>
  );
}
