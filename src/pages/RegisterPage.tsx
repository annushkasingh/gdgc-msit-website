import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, UserPlus } from 'lucide-react';
import { PasswordInput } from '../components/common/PasswordInput';
import { useAuth } from '../context/AuthContext';
import {
  loginWithGooglePopup,
  mapAuthError,
  registerAuthUser,
} from '../services/authService';
import { createMemberProfile, fetchMemberProfile } from '../services/databaseService';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  LEARNING_INTERESTS,
  parseCommaSeparatedTags,
  validateRegistrationInput,
} from '../utils/validation';
import type { AcademicYear } from '../types';

export function RegisterPage() {
  const { user, profile, refreshAuthData } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [academicYear, setAcademicYear] = useState<AcademicYear>('1st Year');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [skillsText, setSkillsText] = useState('');
  const [reasonForJoining, setReasonForJoining] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user && profile) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, profile, navigate]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : prev.length < 12
          ? [...prev, interest]
          : prev
    );
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const validation = validateRegistrationInput({
      fullName,
      email,
      password,
      confirmPassword,
      department,
      academicYear,
      reasonForJoining,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const createdUser = await registerAuthUser(email, password, fullName);
      const parsedSkills = parseCommaSeparatedTags(skillsText, 15, 60);

      await createMemberProfile(createdUser.uid, createdUser.email ?? email.trim().toLowerCase(), {
        fullName,
        department,
        academicYear,
        interests: selectedInterests,
        skills: parsedSkills,
        reasonForJoining,
      });

      await refreshAuthData();
      setSuccessMessage('Account created and profile saved. Redirecting to your Member Dashboard...');
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 650);
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleContinue = async () => {
    setAuthError(null);
    setGoogleLoading(true);
    try {
      const googleUser = await loginWithGooglePopup();
      const existingProfile = await fetchMemberProfile(googleUser.uid);
      await refreshAuthData();
      if (existingProfile) {
        navigate('/dashboard', { replace: true });
      } else {
        // Pre-fill Google name & email for quick 1-step profile completion on dashboard
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA] dark:bg-[#0D1015]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Context Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono font-medium text-[#4285F4]">
              Member Registration
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              Join GDGC MSIT
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Create your student member account to receive chapter updates, access your member dashboard, and connect with peer learning tracks at MSIT.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-5 space-y-3 text-sm">
            <p className="font-semibold text-neutral-900 dark:text-neutral-100">
              How registration works
            </p>
            <ol className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed list-decimal list-inside">
              <li>Your credentials are secured directly by Firebase Authentication.</li>
              <li>Your academic profile and interests are stored in Cloud Firestore under your UID.</li>
              <li>Chapter administrators review and activate new member profiles.</li>
            </ol>
          </div>

          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-[#4285F4] hover:underline">
              Sign in here
            </Link>
          </p>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 sm:p-8 space-y-6">
            {/* Google Sign-Up Option */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleGoogleContinue}
                disabled={googleLoading || submitting}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-sm font-medium text-neutral-800 dark:text-neutral-100 transition-colors disabled:opacity-60"
              >
                <span className="font-display font-bold text-[#4285F4]">G</span>
                <span>{googleLoading ? 'Connecting with Google...' : 'Continue with Google'}</span>
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
                <span className="px-3 text-xs text-neutral-400 dark:text-neutral-500">
                  or register with email & password
                </span>
                <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
              </div>
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-lg border border-[#EA4335]/40 bg-[#EA4335]/10 px-4 py-3 text-sm text-[#B91C1C] dark:text-[#FCA5A5]"
              >
                {authError}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="rounded-lg border border-[#34A853]/40 bg-[#34A853]/10 px-4 py-3 text-sm text-[#15803D] dark:text-[#86EFAC] flex items-center gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-fullname"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Full Name <span className="text-[#EA4335]">*</span>
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Verma"
                    className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#EA4335] dark:text-[#F87171]">{errors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Email Address <span className="text-[#EA4335]">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#EA4335] dark:text-[#F87171]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <PasswordInput
                  id="reg-password"
                  label="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 chars (A-Z, a-z, 0-9)"
                  error={errors.password}
                  helperText="At least 8 characters with uppercase, lowercase, and a digit."
                />

                <PasswordInput
                  id="reg-confirm-password"
                  label="Confirm Password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  error={errors.confirmPassword}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-department"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Department / Course <span className="text-[#EA4335]">*</span>
                  </label>
                  <select
                    id="reg-department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  {errors.department && (
                    <p className="text-xs text-[#EA4335] dark:text-[#F87171]">{errors.department}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-year"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Current Academic Year <span className="text-[#EA4335]">*</span>
                  </label>
                  <select
                    id="reg-year"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value as AcademicYear)}
                    className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                  >
                    {ACADEMIC_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                  {errors.academicYear && (
                    <p className="text-xs text-[#EA4335] dark:text-[#F87171]">{errors.academicYear}</p>
                  )}
                </div>
              </div>

              {/* Optional Areas of Interest */}
              <div className="space-y-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                  Areas of Interest <span className="text-xs font-normal text-neutral-500">(Optional)</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {LEARNING_INTERESTS.map((interest) => {
                    const checked = selectedInterests.includes(interest);
                    return (
                      <label
                        key={interest}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#4285F4] bg-[#4285F4]/8 text-neutral-950 dark:text-white'
                            : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(interest)}
                          className="rounded border-neutral-300 text-[#4285F4] focus:ring-[#4285F4]"
                        />
                        <span>{interest}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Optional Technical Skills */}
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-skills"
                  className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                >
                  Technical Skills <span className="text-xs font-normal text-neutral-500">(Optional, comma-separated)</span>
                </label>
                <input
                  id="reg-skills"
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="React, Python, Figma, Firebase, Kotlin"
                  className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                />
              </div>

              {/* Optional Reason for Joining */}
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-reason"
                  className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                >
                  Why do you want to join GDGC MSIT?{' '}
                  <span className="text-xs font-normal text-neutral-500">(Optional)</span>
                </label>
                <textarea
                  id="reg-reason"
                  rows={3}
                  value={reasonForJoining}
                  onChange={(e) => setReasonForJoining(e.target.value)}
                  placeholder="Tell us what you hope to learn, build, or contribute to the campus community..."
                  className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                />
                {errors.reasonForJoining && (
                  <p className="text-xs text-[#EA4335] dark:text-[#F87171]">
                    {errors.reasonForJoining}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting || googleLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#4285F4] hover:bg-[#3367D6] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                <span>{submitting ? 'Creating Member Account...' : 'Create Member Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
