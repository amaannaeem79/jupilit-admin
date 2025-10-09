import type { RootState } from 'src/redux/store';
import type { LoginRequest } from 'src/types/auth.types';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useQuery, useMutation } from '@tanstack/react-query';

import { authService } from 'src/services/auth.service';
import { socketService } from 'src/services/socket.service';
import { setLoading, setCredentials, logout as logoutAction } from 'src/redux/slices/auth-slice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onMutate: () => dispatch(setLoading(true)),
    onSuccess: (response) => {
      dispatch(setCredentials(response));
    },
    onError: () => dispatch(setLoading(false)),
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      // Disconnect socket before logout
      socketService.disconnect();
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

  // Connect/disconnect socket based on authentication status
  useEffect(() => {
    if (auth.isAuthenticated && auth.token && auth.user?.role === 'admin') {
      // Connect socket for admin users only
      if (!socketService.isConnected()) {
        console.log('[useAuth] Connecting socket for admin user');
        socketService.connect(auth.token);
      }
    } else {
      // Disconnect socket if not authenticated or not admin
      if (socketService.isConnected()) {
        console.log('[useAuth] Disconnecting socket');
        socketService.disconnect();
      }
    }
  }, [auth.isAuthenticated, auth.token, auth.user?.role]);

  return {
    ...auth,
    login,
    logout,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    profileData: profileQuery.data,
    isProfileLoading: profileQuery.isLoading,
  };
};
