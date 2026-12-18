import { type ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { logoutAuthUser } from '../../services/authService';

function FullPageLoader({ label }: { label: string }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-16">
      <div className="w-8 h-8 rounded-full border-2 border-neutral-300 dark:border-neutral-700 border-t-[#4285F4] animate-spin mb-4" />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{label}</p>
    </div>
  );
}

export function MemberRoute({ children }: { children: ReactNode }) {
  const { authReady, user } = useAuth();
  const location = useLocation();

  if (!authReady) {
    return <FullPageLoader label="Verifying session..." />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}

export function AdminRoute({ children }: { children: ReactNode }) {
  const { authReady, user, isAdmin, profileLoading } = useAuth();
  const location = useLocation();

  if (!authReady || profileLoading) {
    return <FullPageLoader label="Verifying administrative credentials..." />;
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] rounded-xl p-8">
          <div className="w-11 h-11 rounded-lg bg-[#EA4335]/10 text-[#EA4335] flex items-center justify-center mb-5">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            Administrator Access Required
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
            You are currently signed in as <span className="font-medium text-neutral-900 dark:text-neutral-200">{user.email}</span>, which does not hold verified chapter administrator privileges in Firestore.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/dashboard"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-[#4285F4] text-white hover:bg-[#3367D6] transition-colors"
            >
              Go to Member Dashboard
            </Link>
            <button
              type="button"
              onClick={() => void logoutAuthUser()}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
