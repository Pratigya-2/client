import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Loader2,
  Lock,
  LogIn,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import GlassSelect from '../components/GlassSelect.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { REGISTRATION_OPTIONS } from '../data/festData.js';

const INPUT_CLASS =
  'w-full rounded-xl border border-[#cfe3f0] bg-white/85 px-3.5 py-2.5 text-base font-medium text-[#0f2942] transition-colors focus:border-[#0e8599] focus:outline-none focus:ring-2 focus:ring-[#0e8599]/25 sm:text-[0.95rem] dark:border-[#1e4a73] dark:bg-[#061c33]/80 dark:text-[#ebf8ff] dark:placeholder:text-[#6e98b5] dark:focus:border-[#38bdf8]';

/**
 * Dedicated Login (`/login`) and Participant Account Creation (`/signup`) Portal.
 * - `/login`: Role selector between Participant (`user`) and Committee Admin (`admin`),
 *   showing role-specific fields and a clear prompt below User Login to create an account.
 * - `/signup`: Participant registration asking required account details + optional saved
 *   profile defaults for auto-filling competition forms, with a prompt below back to Login.
 * - Automatically redirects authenticated users directly to `/profile` and admins to `/admin`.
 */
export default function AuthPage({ pageType, onSuccess, onError }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated, isAdmin, login, signup } = useAuth();

  const queryMode = searchParams.get('mode');
  const queryRole = searchParams.get('role');
  const redirectTarget = searchParams.get('redirect') || '';

  const isSignupView = pageType === 'signup' || (!pageType && queryMode === 'signup');
  const resolvedRole =
    queryRole === 'admin' || (!pageType && queryMode === 'admin') ? 'admin' : 'user';

  const [loginRole, setLoginRole] = useState(resolvedRole);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    institution: '',
    educationLevel: '',
    location: '',
    teamName: '',
    teamMembers: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync login role when navigating with ?role=admin or ?mode=admin
  useEffect(() => {
    if (!isSignupView && (queryRole === 'admin' || queryMode === 'admin')) {
      setLoginRole('admin');
      setErrorMsg('');
    }
  }, [isSignupView, queryRole, queryMode]);

  // Direct redirect when already signed in: admin -> dashboard, participant -> profile
  useEffect(() => {
    if (!isAuthenticated) return;
    if (isAdmin) {
      navigate('/admin', { replace: true });
    } else {
      navigate(redirectTarget || '/profile', { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate, redirectTarget]);

  const handleRoleSelect = (nextRole) => {
    setLoginRole(nextRole);
    setErrorMsg('');
    if (!isSignupView && pageType === 'login') {
      const nextParams = {};
      if (nextRole === 'admin') nextParams.role = 'admin';
      if (redirectTarget) nextParams.redirect = redirectTarget;
      setSearchParams(nextParams, { replace: true });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    const email = form.email.trim();
    const password = form.password;

    if (isSignupView) {
      if (!form.fullName.trim() || form.fullName.trim().length < 2) {
        setErrorMsg('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!email) {
        setErrorMsg('Email address is required.');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password must be at least 6 characters.');
        return;
      }
    } else if (!email || !password) {
      setErrorMsg(
        loginRole === 'admin'
          ? 'Please enter the official admin email address and password.'
          : 'Please enter your email address and password.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      if (isSignupView) {
        const res = await signup({
          fullName: form.fullName.trim(),
          email,
          password,
          phone: form.phone.trim(),
          institution: form.institution.trim(),
          educationLevel: form.educationLevel,
          location: form.location.trim(),
          teamName: form.teamName.trim(),
          teamMembers: form.teamMembers.trim(),
        });
        onSuccess?.(res.message || 'Account created successfully.');
        navigate('/profile', { replace: true });
      } else {
        const res = await login({
          email,
          password,
          loginAs: loginRole,
        });
        onSuccess?.(res.message || 'Logged in successfully.');
        if (res.account?.role === 'admin') {
          navigate('/admin', { replace: true });
        } else {
          navigate(redirectTarget || '/profile', { replace: true });
        }
      }
    } catch (error) {
      const msg = error.message || 'Authentication failed. Please check your credentials.';
      setErrorMsg(msg);
      onError?.(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const loginLinkTo = redirectTarget
    ? `/login?redirect=${encodeURIComponent(redirectTarget)}`
    : '/login';
  const signupLinkTo = redirectTarget
    ? `/signup?redirect=${encodeURIComponent(redirectTarget)}`
    : '/signup';

  return (
    <div className="page-enter">
      <PageHeader
        eyebrow={
          isSignupView
            ? 'Participant Registration'
            : loginRole === 'admin'
              ? 'Committee Administration'
              : 'Participant Access'
        }
        title={
          isSignupView
            ? 'Create Your Account'
            : loginRole === 'admin'
              ? 'Admin Portal Login'
              : 'Sign In to PRATIGYA 2.0'
        }
        description={
          isSignupView
            ? 'Create a participant account to save your profile details once, auto-fill competition forms, and track approval status from your profile.'
            : loginRole === 'admin'
              ? 'Committee administrators can log in using authorized credentials to manage team registrations and exports.'
              : 'Select User or Admin below and enter your credentials to continue directly to your profile or dashboard.'
        }
        badge={isSignupView ? 'Sign Up' : loginRole === 'admin' ? 'Admin' : 'Login'}
        currentLabel={isSignupView ? 'Create Account' : 'Login'}
      />

      <section className="mx-auto max-w-[660px] px-[5vw] py-10 sm:py-14">
        <div className="liquid-glass rounded-[28px] p-5 sm:p-8">
          {/* Login Page: 2-Option Role Selector (User vs Admin) */}
          {!isSignupView && (
            <div className="mb-6">
              <p className="mb-2 text-xs font-extrabold tracking-[0.14em] text-[#4b6982] uppercase dark:text-[#89b4cf]">
                Select Login Role
              </p>
              <div
                role="tablist"
                aria-label="Select login account type"
                className="liquid-glass grid grid-cols-2 gap-1.5 rounded-2xl p-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={loginRole === 'user'}
                  onClick={() => handleRoleSelect('user')}
                  className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold transition-all ${
                    loginRole === 'user'
                      ? 'btn-primary text-white shadow-xs'
                      : 'text-[#4b6982] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:bg-[#0b3152]/70 dark:hover:text-white'
                  }`}
                >
                  <User size={16} />
                  <span>User</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={loginRole === 'admin'}
                  onClick={() => handleRoleSelect('admin')}
                  className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold transition-all ${
                    loginRole === 'admin'
                      ? 'bg-[#0a3c6b] text-white shadow-xs dark:bg-[#0d9488]'
                      : 'text-[#4b6982] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:bg-[#0b3152]/70 dark:hover:text-white'
                  }`}
                >
                  <ShieldCheck size={16} />
                  <span>Admin</span>
                </button>
              </div>
            </div>
          )}

          {!isSignupView && loginRole === 'admin' && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#b8dce8] bg-[#e9f5fa]/85 px-4 py-3 text-xs leading-relaxed text-[#184b68] dark:border-[#1e4a73] dark:bg-[#051d33]/85 dark:text-[#9cc7de]">
              <Lock size={16} className="mt-0.5 shrink-0 text-[#0e8599] dark:text-[#5eead4]" />
              <span>
                Committee Admin access is login-only. Enter your authorized admin email and password
                to proceed straight to the Admin Dashboard.
              </span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#e7b4ae] bg-[#fdf2f0]/95 px-4 py-3 text-sm font-semibold text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215]/90 dark:text-[#ffb4ab]"
            >
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {isSignupView && (
              <label className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
                <span>Full name *</span>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  placeholder="e.g. Aarav Bist"
                  className={INPUT_CLASS}
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
              <span>{!isSignupView && loginRole === 'admin' ? 'Admin email address *' : 'Email address *'}</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder={
                  !isSignupView && loginRole === 'admin'
                    ? 'admin@pratigya.fwu.edu.np'
                    : 'you@college.edu.np'
                }
                className={INPUT_CLASS}
              />
            </label>

            <div className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="auth-password">
                  {!isSignupView && loginRole === 'admin' ? 'Admin password *' : 'Password *'}
                </label>
                {!isSignupView && loginRole === 'user' && (
                  <Link
                    to={
                      form.email.trim()
                        ? `/forgot-password?email=${encodeURIComponent(form.email.trim())}`
                        : '/forgot-password'
                    }
                    className="text-xs font-bold text-[#0f5da8] hover:underline dark:text-[#5eead4]"
                  >
                    Forgot password?
                  </Link>
                )}
              </div>
              <input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={isSignupView ? 'new-password' : 'current-password'}
                value={form.password}
                onChange={handleChange}
                required
                placeholder={
                  isSignupView
                    ? 'Create a strong password (min 6 characters)'
                    : 'Enter your password'
                }
                className={INPUT_CLASS}
              />
            </div>

            {isSignupView && (
              <div className="space-y-4 rounded-2xl border border-[#cfe3f0]/80 bg-white/50 p-4 dark:border-[#1e4a73] dark:bg-[#041628]/65">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#0e8599] uppercase dark:text-[#5eead4]">
                    Profile Defaults (Optional)
                  </p>
                  <p className="mt-0.5 text-xs text-[#4b6982] dark:text-[#89b4cf]">
                    Save these now or update anytime inside your profile to auto-fill team forms.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-xs font-bold text-[#0f2942] dark:text-[#cdeeff]">
                    <span>Mobile number</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+977 98XXXXXXXX"
                      className={INPUT_CLASS}
                    />
                  </label>

                  <div className="flex min-w-0 flex-col gap-1 text-xs font-bold text-[#0f2942] dark:text-[#cdeeff]">
                    <span>Education level</span>
                    <GlassSelect
                      name="educationLevel"
                      value={form.educationLevel}
                      onChange={handleChange}
                      options={REGISTRATION_OPTIONS.educationLevels}
                      placeholder="Select level (optional)"
                      ariaLabel="Education level"
                    />
                  </div>

                  <label className="flex flex-col gap-1 text-xs font-bold text-[#0f2942] dark:text-[#cdeeff]">
                    <span>School or college</span>
                    <input
                      name="institution"
                      value={form.institution}
                      onChange={handleChange}
                      placeholder="Far Western University"
                      className={INPUT_CLASS}
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-[#0f2942] dark:text-[#cdeeff]">
                    <span>District or municipality</span>
                    <input
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="Mahendranagar"
                      className={INPUT_CLASS}
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-[#0f2942] sm:col-span-2 dark:text-[#cdeeff]">
                    <span>Default team name</span>
                    <input
                      name="teamName"
                      value={form.teamName}
                      onChange={handleChange}
                      placeholder="e.g. Himalayan Builders"
                      className={INPUT_CLASS}
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-[#0f2942] sm:col-span-2 dark:text-[#cdeeff]">
                    <span>Default teammates (one name per line)</span>
                    <textarea
                      name="teamMembers"
                      rows={2}
                      value={form.teamMembers}
                      onChange={handleChange}
                      placeholder={'Sita Joshi\nRamesh Thapa'}
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary mt-2 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : isSignupView ? (
                <UserPlus size={16} />
              ) : loginRole === 'admin' ? (
                <ShieldCheck size={16} />
              ) : (
                <LogIn size={16} />
              )}
              {isSubmitting
                ? 'Signing you in…'
                : isSignupView
                  ? 'Create Account'
                  : loginRole === 'admin'
                    ? 'Login to Admin Dashboard'
                    : 'Login'}
            </button>
          </form>

          {/* Bottom Switch Prompts matching required flow */}
          {!isSignupView && loginRole === 'user' && (
            <div className="mt-5 border-t border-[#cfe3f0]/75 pt-4 text-center text-sm text-[#4b6982] dark:border-[#1c4b75]/75 dark:text-[#89b4cf]">
              New to PRATIGYA 2.0? Not registered yet?{' '}
              <Link
                to={signupLinkTo}
                className="inline-flex items-center gap-1 font-bold text-[#0f5da8] underline-offset-4 hover:underline dark:text-[#5eead4]"
              >
                Create an account <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {isSignupView && (
            <div className="mt-5 border-t border-[#cfe3f0]/75 pt-4 text-center text-sm text-[#4b6982] dark:border-[#1c4b75]/75 dark:text-[#89b4cf]">
              Already have an account?{' '}
              <Link
                to={loginLinkTo}
                className="inline-flex items-center gap-1 font-bold text-[#0f5da8] underline-offset-4 hover:underline dark:text-[#5eead4]"
              >
                Sign in to your account <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
