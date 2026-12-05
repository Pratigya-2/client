import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Save,
  ShieldCheck,
  User,
} from 'lucide-react';
import GlassSelect from '../components/GlassSelect.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { COMPETITION_LABELS, REGISTRATION_OPTIONS } from '../data/festData.js';
import { fetchMyRegistrations } from '../services/registrationApi.js';
import { STATUS_LABELS } from '../utils/excelExport.js';

const INPUT_CLASS =
  'w-full rounded-xl border border-[#cfe3f0] bg-white/85 px-3.5 py-2.5 text-base font-medium text-[#0f2942] transition-colors focus:border-[#0e8599] focus:outline-none focus:ring-2 focus:ring-[#0e8599]/25 sm:text-[0.95rem] dark:border-[#1e4a73] dark:bg-[#061c33]/80 dark:text-[#ebf8ff] dark:placeholder:text-[#6e98b5] dark:focus:border-[#38bdf8]';

const STATUS_BADGE = {
  pending_review:
    'border-[#e6c57d] bg-[#fef9ec] text-[#8a6110] dark:border-[#b58b35]/50 dark:bg-[#2a200b] dark:text-[#ffd980]',
  approved:
    'border-[#9fd0b9] bg-[#eefaf3] text-[#1a6342] dark:border-[#1f7a5c] dark:bg-[#09291e] dark:text-[#6ee7b7]',
  rejected:
    'border-[#e7b4ae] bg-[#fdf2f0] text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215] dark:text-[#ffb4ab]',
};

/**
 * Participant Profile & My Registrations Dashboard (`/profile`).
 * - Allows participants to save personal/team information for auto-filling registration forms.
 * - Lists every competition registration belonging to the logged-in participant with live status.
 */
export default function ProfilePage({ onSuccess, onError }) {
  const location = useLocation();
  const {
    account,
    isAuthenticated,
    isAdmin,
    isUser,
    isLoadingAuth,
    saveProfile,
    changePassword,
    logout,
  } = useAuth();

  const [profileForm, setProfileForm] = useState({
    fullName: '',
    phone: '',
    institution: '',
    educationLevel: '',
    location: '',
    teamName: '',
    teamMembers: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    next: false,
    confirm: false,
  });
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState(null);

  const [myRegistrations, setMyRegistrations] = useState([]);
  const [isLoadingRegs, setIsLoadingRegs] = useState(true);
  const [regsError, setRegsError] = useState('');

  useEffect(() => {
    if (account && account.role === 'user') {
      setProfileForm({
        fullName: account.fullName || '',
        phone: account.phone || '',
        institution: account.institution || '',
        educationLevel: account.educationLevel || '',
        location: account.location || '',
        teamName: account.teamName || '',
        teamMembers: Array.isArray(account.teamMembers)
          ? account.teamMembers.join('\n')
          : account.teamMembers || '',
      });
    }
  }, [account]);

  const loadMine = useCallback(async () => {
    if (!account || account.role !== 'user') return;
    setIsLoadingRegs(true);
    setRegsError('');
    try {
      const res = await fetchMyRegistrations();
      setMyRegistrations(res.data || []);
    } catch (error) {
      setRegsError(error.message || 'Unable to load your registrations.');
    } finally {
      setIsLoadingRegs(false);
    }
  }, [account]);

  useEffect(() => {
    loadMine();
  }, [loadMine]);

  useEffect(() => {
    if (!isLoadingAuth && isUser && location.hash === '#change-password') {
      const target = document.getElementById('change-password');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [isLoadingAuth, isUser, location.hash]);

  if (isLoadingAuth) {
    return (
      <div className="mx-auto max-w-[1200px] px-[5vw] py-36 text-center text-sm font-semibold text-[#4b6982] dark:text-[#9cc7de]">
        Loading your profile…
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/profile" replace />;
  }

  if (isAdmin) {
    return (
      <div className="page-enter">
        <PageHeader
          eyebrow="Committee Admin Session"
          title="Administrator Account"
          description="You are signed in as the Committee Administrator. Use the Admin Dashboard to review and manage all participant submissions."
          currentLabel="Admin Session"
        />
        <section className="mx-auto max-w-[780px] px-[5vw] py-12">
          <div className="liquid-glass flex flex-col items-start justify-between gap-4 rounded-[28px] p-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0e8599]/15 text-[#0e8599] dark:bg-[#2dd4bf]/15 dark:text-[#2dd4bf]">
                <ShieldCheck size={24} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                  {account.fullName}
                </h3>
                <p className="text-sm text-[#4b6982] dark:text-[#9cc7de]">{account.email}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admin"
                className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white"
              >
                Open Admin Dashboard
                <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                onClick={logout}
                className="btn-glass inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
              >
                <LogOut size={15} />
                Log out
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      const res = await saveProfile(profileForm);
      onSuccess?.(res.message || 'Profile saved.');
    } catch (error) {
      onError?.(error.message || 'Failed to save profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordFieldChange = (event) => {
    const { name, value } = event.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    if (passwordStatus?.type === 'error') {
      setPasswordStatus(null);
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    setPasswordStatus(null);

    if (!passwordForm.oldPassword) {
      setPasswordStatus({ type: 'error', text: 'Please enter your current password.' });
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordStatus({
        type: 'error',
        text: 'New password must be at least 6 characters long.',
      });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordStatus({
        type: 'error',
        text: 'New password and confirm password do not match.',
      });
      return;
    }
    if (passwordForm.newPassword === passwordForm.oldPassword) {
      setPasswordStatus({
        type: 'error',
        text: 'New password must be different from your current password.',
      });
      return;
    }

    setIsChangingPassword(true);
    try {
      const res = await changePassword(passwordForm);
      const okMsg = res.message || 'Password updated successfully.';
      setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordStatus({ type: 'success', text: okMsg });
      onSuccess?.(okMsg);
    } catch (error) {
      const errMsg = error.message || 'Unable to change password right now.';
      setPasswordStatus({ type: 'error', text: errMsg });
      onError?.(errMsg);
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="PARTICIPANT PORTAL"
        title={`Welcome, ${account.fullName}`}
        description="Save your personal and team information once to auto-fill competition forms, and monitor the live review status of every program you have registered for."
        currentLabel="My Profile"
      />

      <section className="mx-auto max-w-[1200px] space-y-10 px-[5vw] py-10 sm:py-14">
        {/* Top Account Action Bar */}
        <div className="liquid-glass flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-5 sm:p-6">
          <div className="flex items-center gap-3.5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0f5da8]/12 text-[#0f5da8] dark:bg-[#38bdf8]/15 dark:text-[#38bdf8]">
              <User size={22} />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                {account.fullName}
              </h2>
              <p className="text-sm text-[#4b6982] dark:text-[#9cc7de]">{account.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/register"
              className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white"
            >
              Register for a program
              <ArrowRight size={15} />
            </Link>
            <a
              href="#change-password"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('change-password')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="btn-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold"
            >
              <KeyRound size={15} />
              Change password
            </a>
            <button
              type="button"
              onClick={logout}
              className="btn-glass inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
            >
              <LogOut size={15} />
              Log out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* Left Column: Saved Profile Information for Auto-Fill */}
          <div className="liquid-glass rounded-[28px] p-6 sm:p-7">
            <div className="mb-5">
              <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#0e8599] uppercase dark:text-[#2dd4bf]">
                SAVED PROFILE DEFAULTS
              </span>
              <h3 className="font-display mt-1 text-xl font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                Your Information
              </h3>
              <p className="mt-1 text-sm text-[#4b6982] dark:text-[#9cc7de]">
                Update these fields anytime — they auto-fill whenever you open a competition
                registration form.
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                <span>Full name *</span>
                <input
                  name="fullName"
                  value={profileForm.fullName}
                  onChange={handleFieldChange}
                  required
                  className={INPUT_CLASS}
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                  <span>Mobile number</span>
                  <input
                    name="phone"
                    type="tel"
                    value={profileForm.phone}
                    onChange={handleFieldChange}
                    placeholder="+977 98XXXXXXXX"
                    className={INPUT_CLASS}
                  />
                </label>

                <div className="flex min-w-0 flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                  <span>Education level</span>
                  <GlassSelect
                    name="educationLevel"
                    value={profileForm.educationLevel}
                    onChange={handleFieldChange}
                    options={REGISTRATION_OPTIONS.educationLevels}
                    placeholder="Select your level"
                    ariaLabel="Education level"
                  />
                </div>
              </div>

              <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                <span>School or college</span>
                <input
                  name="institution"
                  value={profileForm.institution}
                  onChange={handleFieldChange}
                  placeholder="e.g. Far Western University"
                  className={INPUT_CLASS}
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                  <span>District or municipality</span>
                  <input
                    name="location"
                    value={profileForm.location}
                    onChange={handleFieldChange}
                    placeholder="e.g. Mahendranagar"
                    className={INPUT_CLASS}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                  <span>Default team name</span>
                  <input
                    name="teamName"
                    value={profileForm.teamName}
                    onChange={handleFieldChange}
                    placeholder="e.g. Himalayan Builders"
                    className={INPUT_CLASS}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                <span>Teammates (one per line)</span>
                <textarea
                  name="teamMembers"
                  value={profileForm.teamMembers}
                  onChange={handleFieldChange}
                  rows={3}
                  placeholder="Optional list of teammates"
                  className={INPUT_CLASS}
                />
              </label>

              <button
                type="submit"
                disabled={isSaving}
                className="btn-primary inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white disabled:opacity-65"
              >
                {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {isSaving ? 'Saving…' : 'Save profile details'}
              </button>
            </form>
          </div>

          {/* Right Column: User's Registered Programs & Security Change Password */}
          <div className="space-y-6">
            <div className="liquid-glass rounded-[28px] p-6 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#0e8599] uppercase dark:text-[#2dd4bf]">
                    MY SUBMISSIONS
                  </span>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                    Program Registrations &amp; Status ({myRegistrations.length})
                  </h3>
                </div>
                <Link
                  to="/register"
                  className="btn-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                >
                  + New registration
                </Link>
              </div>

              {regsError && (
                <p className="mb-4 rounded-2xl border border-[#e7b4ae] bg-[#fdf2f0] px-4 py-3 text-sm font-semibold text-[#9f2d2d]">
                  {regsError}
                </p>
              )}

              {isLoadingRegs ? (
                <p className="py-8 text-center text-sm font-medium text-[#4b6982] dark:text-[#9cc7de]">
                  Loading your registrations…
                </p>
              ) : myRegistrations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#b6d4e6] bg-white/40 p-6 text-center dark:border-[#1e4a73] dark:bg-[#041628]/45">
                  <p className="font-display text-base font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                    No program registrations yet
                  </p>
                  <p className="mt-1 mb-4 text-sm text-[#4b6982] dark:text-[#9cc7de]">
                    Once you submit an entry for Project Exhibition, Idea-verse 2026, or
                    Robotics, its live approval status will appear here.
                  </p>
                  <Link
                    to="/register"
                    className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold text-white"
                  >
                    Register now <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {myRegistrations.map((reg) => (
                    <article
                      key={reg.id || reg.registrationCode}
                      className="rounded-2xl border border-[#cfe3f0] bg-white/75 p-4 transition-colors dark:border-[#1e4a73] dark:bg-[#051a2e]/75"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-lg border border-[#cfe3f0] bg-[#eef6fb] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0f5da8] dark:border-[#1e4a73] dark:bg-[#092744] dark:text-[#38bdf8]">
                            {reg.registrationCode}
                          </span>
                          <span className="text-xs font-bold text-[#0e8599] dark:text-[#2dd4bf]">
                            {COMPETITION_LABELS[reg.competition] || reg.competition}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                            STATUS_BADGE[reg.status] || STATUS_BADGE.pending_review
                          }`}
                        >
                          {reg.status === 'approved' && <CheckCircle2 size={12} />}
                          {STATUS_LABELS[reg.status] || 'Pending Review'}
                        </span>
                      </div>

                      <h4 className="font-display mt-2.5 text-base font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                        {reg.teamName}
                        {(reg.projectTitle || reg.robotName) && (
                          <span className="ml-1.5 text-sm font-medium text-[#4b6982] dark:text-[#9cc7de]">
                            — {reg.projectTitle || reg.robotName}
                          </span>
                        )}
                      </h4>

                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#4b6982] dark:text-[#9cc7de]">
                        <span>
                          Payment: <strong>{reg.paymentMethod === 'bank_qr' ? 'Bank QR' : 'Cash / on-site'}</strong>
                          {reg.paymentReference ? ` (${reg.paymentReference})` : ''}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} />
                          {new Date(reg.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                        {reg.demoUrl && (
                          <a
                            href={reg.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f5da8] underline dark:text-[#38bdf8]"
                          >
                            View demo link <ExternalLink size={12} />
                          </a>
                        )}
                        {reg.paymentScreenshotUrl && (
                          <a
                            href={reg.paymentScreenshotUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e8599] underline dark:text-[#5eead4]"
                          >
                            View payment screenshot <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Change Password Card (No Email Required) */}
            <div
              id="change-password"
              className="liquid-glass scroll-mt-28 rounded-[28px] p-6 sm:p-7"
            >
              <div className="mb-5">
                <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#0e8599] uppercase dark:text-[#2dd4bf]">
                  ACCOUNT SECURITY
                </span>
                <h3 className="font-display mt-1 flex items-center gap-2 text-xl font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                  <Lock size={19} className="text-[#0e8599] dark:text-[#2dd4bf]" />
                  Change Password
                </h3>
                <p className="mt-1 text-sm text-[#4b6982] dark:text-[#9cc7de]">
                  If your account was created automatically when registering, your default
                  password is the mobile number you entered.
                </p>
              </div>

              {passwordStatus && (
                <div
                  role="alert"
                  className={`mb-4 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold ${
                    passwordStatus.type === 'success'
                      ? 'border-[#9fd0b9] bg-[#eefaf3] text-[#1a6342] dark:border-[#1f7a5c] dark:bg-[#09291e] dark:text-[#6ee7b7]'
                      : 'border-[#e7b4ae] bg-[#fdf2f0] text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215] dark:text-[#ffb4ab]'
                  }`}
                >
                  {passwordStatus.type === 'success' ? (
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle size={17} className="mt-0.5 shrink-0" />
                  )}
                  <span>{passwordStatus.text}</span>
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                  <label htmlFor="profile-old-password">Old password *</label>
                  <div className="relative">
                    <input
                      id="profile-old-password"
                      name="oldPassword"
                      type={showPasswords.old ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={passwordForm.oldPassword}
                      onChange={handlePasswordFieldChange}
                      placeholder="Enter current password"
                      required
                      className={`${INPUT_CLASS} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPasswords((prev) => ({ ...prev, old: !prev.old }))
                      }
                      aria-label={showPasswords.old ? 'Hide old password' : 'Show old password'}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#4b6982] transition-colors hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:text-white"
                    >
                      {showPasswords.old ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <div className="flex justify-end pt-0.5">
                    <Link
                      to={`/forgot-password${account?.email ? `?email=${encodeURIComponent(account.email)}` : ''}`}
                      className="text-xs font-semibold text-[#0f5da8] underline decoration-[#0f5da8]/45 underline-offset-2 transition-colors hover:text-[#0e8599] dark:text-[#5eead4] dark:hover:text-white"
                    >
                      Forgot old password? Reset via email
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                    <span>New password *</span>
                    <div className="relative">
                      <input
                        name="newPassword"
                        type={showPasswords.next ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordFieldChange}
                        placeholder="Minimum 6 characters"
                        minLength={6}
                        required
                        className={`${INPUT_CLASS} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPasswords((prev) => ({ ...prev, next: !prev.next }))
                        }
                        aria-label={showPasswords.next ? 'Hide new password' : 'Show new password'}
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#4b6982] transition-colors hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:text-white"
                      >
                        {showPasswords.next ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-bold text-[#143f6b] dark:text-[#d8effc]">
                    <span>Confirm new password *</span>
                    <div className="relative">
                      <input
                        name="confirmPassword"
                        type={showPasswords.confirm ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={passwordForm.confirmPassword}
                        onChange={handlePasswordFieldChange}
                        placeholder="Re-enter new password"
                        minLength={6}
                        required
                        className={`${INPUT_CLASS} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPasswords((prev) => ({ ...prev, confirm: !prev.confirm }))
                        }
                        aria-label={
                          showPasswords.confirm ? 'Hide confirm password' : 'Show confirm password'
                        }
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#4b6982] transition-colors hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:text-white"
                      >
                        {showPasswords.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="btn-primary inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white disabled:opacity-65"
                >
                  {isChangingPassword ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <KeyRound size={16} />
                  )}
                  {isChangingPassword ? 'Updating password…' : 'Update password'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
