import { useMutation, useQuery } from '@tanstack/react-query';
import { authApi } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/stores/authStore';
import { LoginRequest, RegisterRequest } from '@/lib/types/api';
import { router } from 'expo-router';

export function useLogin() {
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authApi.login(credentials),
    onSuccess: (response) => {
      setUser(response.data.user);
      setAuthenticated(true);
      router.replace('/(base)');
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    // Don't auto-login, let component handle success message
  });
}

export function useLogout() {
  const logout = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      router.replace('/(auth)/login');
    },
  });
}

export function useProfile() {
  const setUser = useAuthStore((state) => state.setUser);

  return useQuery({
    queryKey: ['profile'],
    queryFn: () => authApi.getProfile(),
    onSuccess: (data) => {
      setUser(data);
    },
  });
}

/**
 * Hook to fetch current user profile with TPS3R data
 */
export function useMe() {
  const setUser = useAuthStore((state) => state.setUser);

  return useQuery({
    queryKey: ['me'],
    queryFn: () => authApi.getMe(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useAuth() {
  return useAuthStore();
}
