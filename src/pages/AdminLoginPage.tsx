import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { PasswordInput } from '../components/common/PasswordInput';
import { useAuth } from '../context/AuthContext';
import {
  loginWithEmailPassword,
  loginWithGooglePopup,
  logoutAuthUser,
  mapAuthError,
} from '../services/authService';
import { checkAdminAuthorization } from '../services/databaseService';
import { isValidEmail } from '../utils/validation';

export function AdminLoginPage() {
  const { authReady, user, isAdmin, refreshAuthData } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authReady && user && isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [authReady, user, isAdmin, navigate]);

  const verifyAndProceed = async (
    uid: string,
    userEmail: string | null | undefined,
    emailVerified: boolean
  ) => {
    const allowed = await checkAdminAuthorization(uid, userEmail, emailVerified);
    await refreshAuthData();
    if (!allowed) {
      await logoutAuthUser();
      setError(
        'Access denied: This account does not have verified administrator privileges in the Firestore /admins allowlist.'
      );
      return;
    }
    navigate('/admin', { replace: true });
  };

  const handleAdminEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError('Please enter a valid administrator email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const signedIn = await loginWithEmailPassword(email, password);
      await verifyAndProceed(signedIn.uid, signedIn.email, signedIn.emailVerified);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleAdminGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      const signedIn = await loginWithGooglePopup();
      await verifyAndProceed(signedIn.uid, signedIn.email, signedIn.emailVerified);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 bg-[#FAFAFA] dark:bg-[#0D1015]">
      <div className="max-w-md w-full space-y-6">
        <div className="space-y-2 text-center">
          <div className="w-11 h-11 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] flex items-center justify-center mx-auto mb-3 text-[#4285F4]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-xs font-mono font-medium text-[#EA4335]">
            Restricted Access · Chapter Administration
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Admin Console Sign In
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Authorized chapter leads only. Public admin registration is disabled; privileges are verified against Firestore Security Rules.
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 sm:p-8 space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-[#EA4335]/40 bg-[#EA4335]/10 px-4 py-3 text-sm text-[#B91C1C] dark:text-[#FCA5A5]"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleAdminGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-sm font-medium text-neutral-800 dark:text-neutral-100 transition-colors disabled:opacity-60"
          >
            <span className="font-display font-bold text-[#4285F4]">G</span>
            <span>Verify Admin with Google</span>
          </button>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
            <span className="px-3 text-xs text-neutral-400 dark:text-neutral-500">
              or sign in with admin credentials
            </span>
            <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
          </div>

          <form onSubmit={handleAdminEmailLogin} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
              >
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gdgcmsit.org"
                className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
              />
            </div>

            <PasswordInput
              id="admin-password"
              label="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-60 text-sm font-semibold transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>{loading ? 'Verifying Privileges...' : 'Sign In to Admin Console'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
          Looking for the student portal?{' '}
          <Link to="/login" className="font-medium text-[#4285F4] hover:underline">
            Go to Member Login
          </Link>
        </p>
      </div>
    </main>
  );
}
