import { useSelector, useDispatch } from 'react-redux';
import { useMutation, useQuery } from '@tanstack/react-query';

import type { RootState } from 'src/redux/store';
import type { LoginRequest } from 'src/types/auth.types';

import { logout as logoutAction, setCredentials, setLoading } from 'src/redux/slices/auth-slice';
import { authService } from 'src/services/auth.service';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onMutate: () => dispatch(setLoading(true)),
    onSuccess: (response) => {
      dispatch(setCredentials(response.data));
    },
    onError: () => dispatch(setLoading(false)),
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      dispatch(logoutAction());
    },
  });

  const profileQuery = useQuery({
    queryKey: ['profile'],
    queryFn: () => authService.getProfile(),
    enabled: !!auth.token && auth.isAuthenticated,
  });

  const login = (credentials: LoginRequest) => loginMutation.mutateAsync(credentials);

  const logout = () => logoutMutation.mutateAsync();

  return {
    ...auth,
    login,
    logout,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    profileData: profileQuery.data?.data,
    isProfileLoading: profileQuery.isLoading,
  };
};
