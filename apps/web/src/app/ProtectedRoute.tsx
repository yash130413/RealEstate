import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, authChecked } = useAuthStore();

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

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
