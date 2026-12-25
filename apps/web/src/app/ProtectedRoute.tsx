import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store';

const ROLE_SEGMENTS = ['builder', 'broker', 'investor'] as const;

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, authChecked, user } = useAuthStore();
  const location = useLocation();

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f3ede3] dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gray-950 border-t-transparent dark:border-white dark:border-t-transparent" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
            Restoring session
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const workspace = location.pathname.split('/')[2];
  if (
    workspace &&
    ROLE_SEGMENTS.includes(workspace as (typeof ROLE_SEGMENTS)[number]) &&
    workspace !== user.role
  ) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return <>{children}</>;
};
