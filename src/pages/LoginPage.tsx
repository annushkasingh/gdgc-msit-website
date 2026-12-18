import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LogIn } from 'lucide-react';
import { PasswordInput } from '../components/common/PasswordInput';
import { useAuth } from '../context/AuthContext';
import {
  loginWithEmailPassword,
  loginWithGooglePopup,
  mapAuthError,
  sendResetPasswordLink,
} from '../services/authService';
import { isValidEmail } from '../utils/validation';

export function LoginPage() {
  const { user, authReady, refreshAuthData } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [resetMode, setResetMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSending, setResetSending] = useState(false);
  const [resetFeedback, setResetFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (authReady && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [authReady, user, navigate]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      await loginWithEmailPassword(email, password);
      await refreshAuthData();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await loginWithGooglePopup();
      await refreshAuthData();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetFeedback(null);

    if (!isValidEmail(resetEmail)) {
      setError('Please enter a valid email address for password reset.');
      return;
    }

    setResetSending(true);
    try {
      await sendResetPasswordLink(resetEmail);
      setResetFeedback(
        'Password reset instructions have been sent if an account exists for that email address.'
      );
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setResetSending(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 bg-[#FAFAFA] dark:bg-[#0D1015]">
      <div className="max-w-md w-full space-y-6">
        <div className="space-y-2 text-center">
          <p className="text-xs font-mono font-medium text-[#4285F4]">
            GDGC MSIT Member Portal
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {resetMode ? 'Reset your password' : 'Member Sign In'}
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {resetMode
              ? 'Enter your registered email to receive a password reset link.'
              : 'Access your GDGC MSIT profile, registration details, and membership status.'}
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

          {resetFeedback && (
            <div
              role="status"
              className="rounded-lg border border-[#34A853]/40 bg-[#34A853]/10 px-4 py-3 text-sm text-[#15803D] dark:text-[#86EFAC] flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{resetFeedback}</span>
            </div>
          )}

          {resetMode ? (
            <form onSubmit={handlePasswordReset} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="reset-email"
                  className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                >
                  Registered Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                />
              </div>

              <button
                type="submit"
                disabled={resetSending}
                className="w-full py-2.5 px-4 rounded-lg bg-[#4285F4] hover:bg-[#3367D6] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
              >
                {resetSending ? 'Sending Reset Link...' : 'Send Password Reset Link'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setResetMode(false);
                  setError(null);
                  setResetFeedback(null);
                }}
                className="w-full py-2 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              >
                Back to Sign In
              </button>
            </form>
          ) : (
            <>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-sm font-medium text-neutral-800 dark:text-neutral-100 transition-colors disabled:opacity-60"
              >
                <span className="font-display font-bold text-[#4285F4]">G</span>
                <span>Sign in with Google</span>
              </button>

              <div className="relative flex items-center">
                <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
                <span className="px-3 text-xs text-neutral-400 dark:text-neutral-500">
                  or with email
                </span>
                <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
              </div>

              <form onSubmit={handleLogin} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="login-email"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                  />
                </div>

                <PasswordInput
                  id="login-password"
                  label="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setResetMode(true);
                      setResetEmail(email);
                      setError(null);
                    }}
                    className="text-xs font-medium text-[#4285F4] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#4285F4] hover:bg-[#3367D6] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>

        <div className="text-center space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
          <p>
            New to GDGC MSIT?{' '}
            <Link to="/register" className="font-semibold text-[#4285F4] hover:underline">
              Register as a Member
            </Link>
          </p>
          <p className="text-xs">
            Chapter coordinator?{' '}
            <Link to="/admin/login" className="text-neutral-700 dark:text-neutral-300 hover:underline">
              Go to Admin Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
