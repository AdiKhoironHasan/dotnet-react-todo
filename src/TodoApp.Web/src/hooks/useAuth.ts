import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import { authApi } from '@/api/auth';
import { useAuthStore } from '@/store/useAuthStore';

export function useSignIn() {
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authApi.signIn(email, password),
    onSuccess: (data) => {
      setUser(data.user, data.token);
      navigate('/');
    },
  });
}

export function useSignUp() {
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: ({ name, email, password }: { name: string; email: string; password: string }) =>
      authApi.signUp(name, email, password),
    onSuccess: (data) => {
      setUser(data.user, data.token);
      navigate('/');
    },
  });
}

export function useForgotPassword() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (email: string) => authApi.forgotPassword(email),
    onSuccess: () => {
      navigate('/auth/check-email');
    },
  });
}

export function useResetPassword() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ token, newPassword }: { token: string; newPassword: string }) =>
      authApi.resetPassword(token, newPassword),
    onSuccess: () => {
      navigate('/auth/sign-in');
    },
  });
}

export function useSignOut() {
  const navigate = useNavigate();
  const clearUser = useAuthStore((s) => s.clearUser);

  return useMutation({
    mutationFn: () => authApi.signOut(),
    onSuccess: () => {
      clearUser();
      navigate('/auth/sign-in');
    },
  });
}
