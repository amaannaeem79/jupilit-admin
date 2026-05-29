import { Navigate } from 'react-router-dom';

import { useAuth } from 'src/hooks/use-auth';

// ----------------------------------------------------------------------

type ProtectedRouteProps = {
  children: React.ReactNode;
};

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null; // or a loading spinner
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/sign-in" replace />;
  }

  return <>{children}</>;
}
