import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  requestForgotPasswordCode,
  submitPasswordReset,
  verifyResetCode,
} from '../services/authApi.js';

const INPUT_CLASS =
  'w-full rounded-xl border border-[#cfe3f0] bg-white/85 px-3.5 py-2.5 text-base font-medium text-[#0f2942] transition-colors focus:border-[#0e8599] focus:outline-none focus:ring-2 focus:ring-[#0e8599]/25 sm:text-[0.95rem] dark:border-[#1e4a73] dark:bg-[#061c33]/80 dark:text-[#ebf8ff] dark:placeholder:text-[#6e98b5] dark:focus:border-[#38bdf8]';

/**
 * Production 3-Step Token-Based Password Reset Flow (`/forgot-password`):
 * - Step 1 ('email'): Enter email (pre-filled if signed in as a participant) and send a 6-digit email code.
 * - Step 2 ('code') : Enter the 6-digit email verification code -> verifies & returns `pratigya_rst_...` token.
 * - Step 3 ('reset'): Revealed strictly AFTER 6-digit code verification succeeds -> sets & hashes new password in DB.
 */
export default function ForgotPasswordPage({ onSuccess, onError }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { account, isUser, adoptSession } = useAuth();

  const initialEmail =
    searchParams.get('email') || (isUser && account?.email ? account.email : '');

  const [step, setStep] = useState('email'); // 'email' | 'code' | 'reset'
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (!email && isUser && account?.email) {
      setEmail(account.email);
    }
  }, [account, isUser, email]);

  const handleRequestCode = async (event) => {
    event?.preventDefault?.();
    setErrorMsg('');
    setInfoMsg('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setErrorMsg('Please enter your account email address.');
      return;
    }

    setIsBusy(true);
    try {
      const res = await requestForgotPasswordCode(trimmedEmail);
      setEmail(res.email || trimmedEmail);
      setInfoMsg(
        res.message ||
          `A 6-digit verification code has been sent to ${trimmedEmail}. Please check your inbox and spam folder.`
      );
      setStep('code');
      onSuccess?.('Verification code sent to your email.');
    } catch (error) {
      const msg = error.message || 'Unable to send verification code.';
      setErrorMsg(msg);
      onError?.(msg);
    } finally {
      setIsBusy(false);
    }
  };

  const handleVerifyCode = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    const cleanedCode = code.replace(/\D/g, '').slice(0, 6);
    if (cleanedCode.length !== 6) {
      setErrorMsg('Please enter the exact 6-digit numeric code sent to your email.');
      return;
    }

    setIsBusy(true);
    try {
      const res = await verifyResetCode({ email, code: cleanedCode });
      setResetToken(res.resetToken);
      setInfoMsg(res.message || 'Code verified! You can now set your new password.');
      setStep('reset');
      onSuccess?.('6-digit code verified.');
    } catch (error) {
      const msg = error.message || 'Verification failed. Check your 6-digit code.';
      setErrorMsg(msg);
      onError?.(msg);
    } finally {
      setIsBusy(false);
    }
  };

  const handleResetPassword = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('New password and confirm password do not match.');
      return;
    }

    setIsBusy(true);
    try {
      const res = await submitPasswordReset({
        resetToken,
        newPassword,
        confirmPassword,
      });
      if (res.token && res.account) {
        adoptSession(res.token, res.account);
      }
      onSuccess?.(res.message || 'Your password has been updated!');
      navigate('/profile', { replace: true });
    } catch (error) {
      const msg = error.message || 'Unable to update password. Please start again.';
      setErrorMsg(msg);
      onError?.(msg);
    } finally {
      setIsBusy(false);
    }
  };

  const stepIndex = step === 'email' ? 1 : step === 'code' ? 2 : 3;

  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="Account Security"
        title="Reset Your Password"
        description="We will email a 6-digit verification code to confirm your account before allowing a password reset."
        badge={`Step ${stepIndex} of 3`}
        currentLabel="Forgot Password"
      />

      <section className="mx-auto max-w-[600px] px-[5vw] py-10 sm:py-14">
        <div className="liquid-glass rounded-[28px] p-5 sm:p-8">
          {/* 3-Step Visual Progress Bar */}
          <div className="mb-6 grid grid-cols-3 gap-2">
            {[
              { id: 1, label: '1. Email' },
              { id: 2, label: '2. 6-Digit Code' },
              { id: 3, label: '3. New Password' },
            ].map((item) => {
              const active = stepIndex === item.id;
              const done = stepIndex > item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl px-2.5 py-2 text-center text-xs font-bold transition-colors ${
                    active
                      ? 'btn-primary text-white'
                      : done
                        ? 'border border-[#0e8599]/40 bg-[#ebf9fa]/85 text-[#0e8599] dark:border-[#5eead4]/40 dark:bg-[#083047]/80 dark:text-[#5eead4]'
                        : 'border border-[#cfe3f0] bg-white/55 text-[#4b6982] dark:border-[#1e4a73] dark:bg-[#041628]/60 dark:text-[#89b4cf]'
                  }`}
                >
                  {item.label}
                </div>
              );
            })}
          </div>

          {infoMsg && (
            <div className="mb-4 flex items-start gap-2.5 rounded-2xl border border-[#9fd0b9] bg-[#eefaf3]/90 px-4 py-3 text-xs leading-relaxed font-semibold text-[#1a6342] dark:border-[#1f7a5c] dark:bg-[#09291e]/85 dark:text-[#6ee7b7]">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              <span>{infoMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-2xl border border-[#e7b4ae] bg-[#fdf2f0]/95 px-4 py-3 text-sm font-semibold text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215]/90 dark:text-[#ffb4ab]"
            >
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: Request 6-digit email code */}
          {step === 'email' && (
            <form onSubmit={handleRequestCode} noValidate className="space-y-4">
              <div className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
                <label htmlFor="reset-email">Account email address *</label>
                <input
                  id="reset-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  required
                  placeholder="you@college.edu.np"
                  className={INPUT_CLASS}
                />
                <span className="text-xs font-normal text-[#4b6982] dark:text-[#89b4cf]">
                  We will send a 6-digit reset verification code directly to this email inbox.
                </span>
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="btn-primary inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-bold text-white disabled:opacity-65"
              >
                {isBusy ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
                {isBusy ? 'Sending email…' : 'Send 6-Digit Verification Code'}
              </button>
            </form>
          )}

          {/* STEP 2: Verify 6-digit numeric code before exposing password reset fields */}
          {step === 'code' && (
            <form onSubmit={handleVerifyCode} noValidate className="space-y-4">
              <div className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
                <label htmlFor="reset-code">Enter 6-digit code from your email *</label>
                <input
                  id="reset-code"
                  name="code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    if (errorMsg) setErrorMsg('');
                  }}
                  required
                  placeholder="000000"
                  className={`${INPUT_CLASS} text-center font-mono text-xl font-extrabold tracking-[0.45em]`}
                />
                <span className="text-xs font-normal text-[#4b6982] dark:text-[#89b4cf]">
                  Check the inbox (and spam folder) of <strong>{email}</strong>. Code expires in 15 minutes.
                </span>
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="btn-primary inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-bold text-white disabled:opacity-65"
              >
                {isBusy ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
                {isBusy ? 'Verifying code…' : 'Verify 6-Digit Code'}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setStep('email');
                    setCode('');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="cursor-pointer font-semibold text-[#4b6982] hover:text-[#0f5da8] dark:text-[#89b4cf] dark:hover:text-[#5eead4]"
                >
                  Change email address
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleRequestCode}
                  className="cursor-pointer font-bold text-[#0f5da8] hover:underline dark:text-[#5eead4]"
                >
                  Resend code
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: New Password + Confirm New Password (only shown once 6-digit code verified) */}
          {step === 'reset' && (
            <form onSubmit={handleResetPassword} noValidate className="space-y-4">
              <div className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
                <label htmlFor="new-password">Set new password *</label>
                <input
                  id="new-password"
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  required
                  placeholder="Enter new password (min 6 characters)"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="flex flex-col gap-1.5 text-sm font-bold text-[#0f2942] dark:text-[#d8effc]">
                <label htmlFor="confirm-password">Confirm new password *</label>
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  required
                  placeholder="Re-enter your new password"
                  className={INPUT_CLASS}
                />
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="btn-primary inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-bold text-white disabled:opacity-65"
              >
                {isBusy ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />}
                {isBusy ? 'Updating password…' : 'Save New Password'}
              </button>
            </form>
          )}

          <div className="mt-6 border-t border-[#cfe3f0]/75 pt-4 text-center text-sm dark:border-[#1c4b75]/75">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 font-bold text-[#4b6982] transition-colors hover:text-[#0f5da8] dark:text-[#89b4cf] dark:hover:text-[#5eead4]"
            >
              <ArrowLeft size={14} />
              Back to Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
