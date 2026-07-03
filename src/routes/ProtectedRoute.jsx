import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthLoadingScreen = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center bg-carbon-950 gap-4">
    <div className="w-10 h-10 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" />
    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Checking session...</p>
  </div>
);

/**
 * Protects routes that require a Supabase-authenticated user.
 * Redirects unauthenticated visitors to /login (or a custom path).
 */
const ProtectedRoute = ({ children, redirectTo = '/login' }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <AuthLoadingScreen />;
  }

  if (!user) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default ProtectedRoute;
