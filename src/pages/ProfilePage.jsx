import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  KeyRound,
  Loader2,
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
  const { account, isAuthenticated, isAdmin, isLoadingAuth, saveProfile, logout } = useAuth();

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
            <Link
              to="/forgot-password"
              className="btn-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold"
            >
              <KeyRound size={15} />
              Reset password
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

          {/* Right Column: User's Registered Programs & Live Status */}
          <div className="space-y-4">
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

                      {reg.demoUrl && (
                        <a
                          href={reg.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0f5da8] underline dark:text-[#38bdf8]"
                        >
                          View demo link <ExternalLink size={12} />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
