import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import { AuthCard } from '@/components/auth/AuthCard';
import { Button } from '@/components/ui/button';
import { useForgotPassword } from '@/hooks/useAuth';

export function CheckEmailPage() {
  const forgotPassword = useForgotPassword();
  const email = 'name@example.com';

  const handleResend = () => {
    forgotPassword.mutate(email);
  };

  return (
    <AuthCard
      title="Check your email"
      subtitle={
        <span>
          We've sent a password reset link to{' '}
          <span className="font-semibold text-foreground">{email}</span>
        </span>
      }
      iconColor="bg-blue-500"
    >
      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="flex gap-2">
            <AlertCircle className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900">
              Didn't receive the email? Check your spam folder or try resending.
            </p>
          </div>
        </div>

        <Button
          onClick={handleResend}
          className="w-full"
          disabled={forgotPassword.isPending}
        >
          {forgotPassword.isPending ? 'Resending...' : 'Resend Email'}
        </Button>

        <div className="text-center">
          <Link
            to="/auth/sign-in"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthCard>
  );
}
