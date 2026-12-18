import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  LogOut,
  MailCheck,
  RefreshCw,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logoutAuthUser, mapAuthError, resendVerification } from '../services/authService';
import { createMemberProfile, updateOwnMemberProfile } from '../services/databaseService';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  LEARNING_INTERESTS,
  parseCommaSeparatedTags,
  validateProfileUpdateInput,
} from '../utils/validation';
import type { AcademicYear } from '../types';

function formatFirestoreDate(val: unknown): string {
  if (!val) return 'Just now';
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  return 'Recorded';
}

export function MemberDashboardPage() {
  const { user, profile, profileLoading, isAdmin, refreshAuthData } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [academicYear, setAcademicYear] = useState<AcademicYear>('1st Year');
  const [interests, setInterests] = useState<string[]>([]);
  const [skillsText, setSkillsText] = useState('');
  const [reasonForJoining, setReasonForJoining] = useState('');

  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [verificationNotice, setVerificationNotice] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName);
      setDepartment(profile.department);
      setAcademicYear(profile.academicYear);
      setInterests(profile.interests || []);
      setSkillsText((profile.skills || []).join(', '));
      setReasonForJoining(profile.reasonForJoining || '');
    } else if (user) {
      setFullName(user.displayName || '');
    }
  }, [profile, user]);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item)
        ? prev.filter((x) => x !== item)
        : prev.length < 12
          ? [...prev, item]
          : prev
    );
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setFeedback(null);
    setErrorBanner(null);

    const check = validateProfileUpdateInput({
      fullName,
      department,
      academicYear,
      reasonForJoining,
    });

    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const parsedSkills = parseCommaSeparatedTags(skillsText, 15, 60);
      if (!profile) {
        await createMemberProfile(user.uid, user.email ?? '', {
          fullName,
          department,
          academicYear,
          interests,
          skills: parsedSkills,
          reasonForJoining,
        });
        setFeedback('Membership profile created and saved to Cloud Firestore.');
      } else {
        await updateOwnMemberProfile(user.uid, {
          fullName,
          department,
          academicYear,
          interests,
          skills: parsedSkills,
          reasonForJoining,
        });
        setFeedback('Your profile changes have been saved to Cloud Firestore.');
      }
      await refreshAuthData();
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : 'Unable to save profile updates.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResendVerification = async () => {
    if (!user) return;
    setVerificationNotice(null);
    try {
      await resendVerification(user);
      setVerificationNotice('Verification email sent. Check your inbox and then click Refresh Status.');
    } catch (err) {
      setVerificationNotice(mapAuthError(err));
    }
  };

  const handleLogout = async () => {
    await logoutAuthUser();
    navigate('/login', { replace: true });
  };

  if (profileLoading && !profile) {
    return (
      <main className="min-h-[75vh] flex items-center justify-center px-6">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Loading your member profile from Firestore...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] py-10 lg:py-14 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA] dark:bg-[#0D1015]">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div className="space-y-1">
            <p className="text-xs font-mono font-medium text-[#4285F4]">
              Member Dashboard
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
              Welcome, {profile?.fullName || user?.displayName || 'MSIT Member'}
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {user?.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#4285F4] text-[#4285F4] text-sm font-medium hover:bg-[#4285F4]/10 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Open Admin Console</span>
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#151A22] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-sm font-medium transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Email Verification Notice (when unverified) */}
        {user && !user.emailVerified && (
          <div className="rounded-xl border border-[#FBBC05]/50 bg-[#FBBC05]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-neutral-950 dark:text-white flex items-center gap-2">
                <MailCheck className="w-4 h-4 text-[#D97706] dark:text-[#FCD34D]" />
                <span>Email verification pending</span>
              </p>
              <p className="text-xs text-neutral-700 dark:text-neutral-300">
                Verify your email address via the link sent to {user.email}.
              </p>
              {verificationNotice && (
                <p className="text-xs font-medium text-neutral-900 dark:text-white pt-1">
                  {verificationNotice}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResendVerification}
                className="px-3.5 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-medium"
              >
                Resend Email
              </button>
              <button
                type="button"
                onClick={() => void refreshAuthData()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#151A22] text-xs font-medium text-neutral-800 dark:text-neutral-200"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Status</span>
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Registration Summary & Membership Status */}
          <div className="lg:col-span-4 space-y-5">
            <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  Membership Status
                </p>
                <p className="font-display text-xl font-bold capitalize text-neutral-950 dark:text-white">
                  {profile ? profile.membershipStatus : 'Profile Incomplete'}
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {profile?.membershipStatus === 'active'
                    ? 'Your GDGC MSIT membership is active.'
                    : profile?.membershipStatus === 'alumni'
                      ? 'Recorded as MSIT alumni member.'
                      : 'Pending review by chapter administrators. You can update your profile details anytime.'}
                </p>
              </div>

              <dl className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-neutral-500 dark:text-neutral-400">Member UID</dt>
                  <dd className="font-mono text-xs text-neutral-800 dark:text-neutral-200 truncate">
                    {user?.uid}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500 dark:text-neutral-400">Email Verification</dt>
                  <dd className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                    {user?.emailVerified ? 'Verified' : 'Pending Verification'}
                  </dd>
                </div>
                {profile && (
                  <>
                    <div>
                      <dt className="text-xs text-neutral-500 dark:text-neutral-400">Registered On</dt>
                      <dd className="text-xs text-neutral-800 dark:text-neutral-200 tabular-nums">
                        {formatFirestoreDate(profile.createdAt)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-neutral-500 dark:text-neutral-400">Last Updated</dt>
                      <dd className="text-xs text-neutral-800 dark:text-neutral-200 tabular-nums">
                        {formatFirestoreDate(profile.updatedAt)}
                      </dd>
                    </div>
                  </>
                )}
              </dl>
            </section>
          </div>

          {/* Right: Editable Permitted Profile Form */}
          <div className="lg:col-span-8">
            <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                  {profile ? 'Your Member Profile' : 'Complete Your Member Profile'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Update your permitted academic and technical details. Protected fields like membership status and roles can only be modified by chapter administrators.
                </p>
              </div>

              {errorBanner && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#EA4335]/40 bg-[#EA4335]/10 px-4 py-3 text-sm text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errorBanner}
                </div>
              )}

              {feedback && (
                <div
                  role="status"
                  className="rounded-lg border border-[#34A853]/40 bg-[#34A853]/10 px-4 py-3 text-sm text-[#15803D] dark:text-[#86EFAC] flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="dash-fullname"
                      className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="dash-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#EA4335] dark:text-[#F87171]">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="dash-year"
                      className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                    >
                      Academic Year
                    </label>
                    <select
                      id="dash-year"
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
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="dash-department"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Department / Course
                  </label>
                  <select
                    id="dash-department"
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
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    Areas of Interest
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {LEARNING_INTERESTS.map((item) => {
                      const checked = interests.includes(item);
                      return (
                        <label
                          key={item}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#4285F4] bg-[#4285F4]/8 text-neutral-950 dark:text-white'
                              : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleInterest(item)}
                            className="rounded border-neutral-300 text-[#4285F4]"
                          />
                          <span>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="dash-skills"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Technical Skills (comma-separated)
                  </label>
                  <input
                    id="dash-skills"
                    type="text"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    placeholder="TypeScript, Python, Firebase, Flutter"
                    className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="dash-reason"
                    className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    Why I Joined GDGC MSIT
                  </label>
                  <textarea
                    id="dash-reason"
                    rows={3}
                    value={reasonForJoining}
                    onChange={(e) => setReasonForJoining(e.target.value)}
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
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4285F4] hover:bg-[#3367D6] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving Profile...' : 'Save Changes'}</span>
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
