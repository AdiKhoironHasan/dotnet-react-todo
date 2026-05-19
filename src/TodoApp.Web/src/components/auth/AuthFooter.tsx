import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/utils';

interface AuthFooterProps {
  variant: 'back' | 'sign-in' | 'sign-up';
  className?: string;
}

export function AuthFooter({ variant, className }: AuthFooterProps) {
  if (variant === 'back') {
    return (
      <div className={cn('text-left mt-2', className)}>
        <Link
          to="/auth/sign-in"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Sign In
        </Link>
      </div>
    );
  }

  if (variant === 'sign-in') {
    return (
      <div className={cn('text-center mt-2', className)}>
        <span className="text-sm text-muted-foreground">Already have an account? </span>
        <Link to="/auth/sign-in" className="text-sm font-semibold text-foreground hover:underline">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className={cn('text-center mt-2', className)}>
      <span className="text-sm text-muted-foreground">Don&apos;t have an account? </span>
      <Link to="/auth/sign-up" className="text-sm font-semibold text-foreground hover:underline">
        Sign up
      </Link>
    </div>
  );
}
