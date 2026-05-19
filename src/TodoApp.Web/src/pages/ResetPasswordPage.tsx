import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { AuthCard } from '@/components/auth/AuthCard';
import { PasswordInput } from '@/components/auth/PasswordInput';
import { PasswordStrength } from '@/components/auth/PasswordStrength';
import { Button } from '@/components/ui/button';
import { useResetPassword } from '@/hooks/useAuth';
import { resetPasswordSchema, type ResetPasswordFormData } from '@/schemas/authSchema';

export function ResetPasswordPage() {
  const { handleSubmit, formState: { errors }, watch, setValue } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: '', confirmPassword: '' },
  });

  const resetPassword = useResetPassword();
  const newPassword = watch('newPassword');

  const onSubmit = (data: ResetPasswordFormData) => {
    resetPassword.mutate({ token: 'mock-token', newPassword: data.newPassword });
  };

  return (
    <AuthCard
      title="Set new password"
      subtitle="Your new password must be different from previously used passwords"
      iconColor="bg-green-500"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">New Password</label>
          <PasswordInput
            value={newPassword}
            onChange={(v) => setValue('newPassword', v, { shouldValidate: true })}
            error={errors.newPassword?.message}
          />
          <PasswordStrength password={newPassword} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Confirm Password</label>
          <PasswordInput
            value={watch('confirmPassword')}
            onChange={(v) => setValue('confirmPassword', v, { shouldValidate: true })}
            error={errors.confirmPassword?.message}
            icon="check"
          />
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-green-900">
              <p className="font-medium">Password requirements:</p>
              <ul className="mt-1 pl-4 list-disc space-y-0.5">
                <li>At least 8 characters</li>
                <li>One uppercase letter</li>
                <li>One number</li>
                <li>One special character</li>
              </ul>
            </div>
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={resetPassword.isPending}>
          {resetPassword.isPending ? 'Resetting...' : 'Reset Password'}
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
      </form>
    </AuthCard>
  );
}
