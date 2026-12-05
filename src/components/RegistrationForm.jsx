import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ImagePlus,
  KeyRound,
  Loader2,
  QrCode,
  Banknote,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  COMPETITION_LABELS,
  REGISTRATION_OPTIONS,
} from '../data/festData.js';
import GlassSelect from './GlassSelect.jsx';
import {
  submitRegistration,
  uploadPaymentScreenshot,
} from '../services/registrationApi.js';
import {
  buildRegistrationPayload,
  createInitialFormState,
  validateRegistrationForm,
} from '../utils/validation.js';

// 16px (`text-base`) on mobile prevents iOS Safari auto-zoom on input focus
const INPUT_BASE_CLASS =
  'w-full rounded-xl border bg-white/85 px-3.5 py-2.5 text-base font-medium text-[#0f2942] transition-colors focus:border-[#0e8599] focus:outline-none focus:ring-2 focus:ring-[#0e8599]/25 sm:text-[0.95rem] dark:bg-[#061c33]/80 dark:text-[#ebf8ff] dark:placeholder:text-[#6e98b5] dark:focus:border-[#38bdf8] dark:focus:ring-[#38bdf8]/25';

function applyProfileToForm(baseState, account, overwrite = false) {
  if (!account || account.role !== 'user') return baseState;
  const membersString = Array.isArray(account.teamMembers)
    ? account.teamMembers.join('\n')
    : '';
  const pick = (currentVal, profileVal) =>
    overwrite ? profileVal || currentVal || '' : currentVal || profileVal || '';
  return {
    ...baseState,
    fullName: pick(baseState.fullName, account.fullName),
    email: pick(baseState.email, account.email),
    phone: pick(baseState.phone, account.phone),
    institution: pick(baseState.institution, account.institution),
    educationLevel: pick(baseState.educationLevel, account.educationLevel),
    location: pick(baseState.location, account.location),
    teamName: pick(baseState.teamName, account.teamName),
    teamMembers: pick(baseState.teamMembers, membersString),
  };
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Downscales large phone screenshots client-side so uploads complete fast on slow Wi-Fi.
 */
async function prepareScreenshotDataUrl(file) {
  const rawDataUrl = await readFileAsDataUrl(file);
  if (file.size <= 450 * 1024) {
    return rawDataUrl;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const compressed = canvas.toDataURL('image/jpeg', 0.86);
        resolve(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
      } catch {
        resolve(rawDataUrl);
      }
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

/**
 * Reusable field wrapper rendering label, input control, helper text, and validation error.
 */
function FormField({ label, error, help, full = false, children }) {
  return (
    <div
      className={`flex min-w-0 flex-col gap-1.5 text-[0.88rem] font-bold text-[#0f2942] dark:text-[#d8effc] ${
        full ? 'sm:col-span-2' : ''
      }`}
    >
      <span>{label}</span>
      {children}
      {help && (
        <span className="text-xs font-normal text-[#4b6982] dark:text-[#89b4cf]">
          {help}
        </span>
      )}
      {error && (
        <span
          role="alert"
          className="text-xs font-semibold text-[#b94a3b] dark:text-[#ff8a80]"
        >
          {error}
        </span>
      )}
    </div>
  );
}

/**
 * Native interactive registration form replacing all external Google Form links.
 * Features:
 * - Track switcher between Project Exhibition and Idea-verse 2026
 * - Dynamic track-specific fields and digital payment reference toggle
 * - Comprehensive frontend validation + server duplicate-entry error mapping
 * - Loading spinner state and accessible confirmation screen with tracking code
 */
export default function RegistrationForm({
  initialCompetition = 'exhibition',
  onCompetitionChange,
  onSuccess,
  onError,
  onCancel,
}) {
  const { account, isUser, isAuthenticated, adoptSession } = useAuth();
  const containerRef = useRef(null);
  const screenshotInputRef = useRef(null);
  const [formValues, setFormValues] = useState(() =>
    applyProfileToForm(createInitialFormState(initialCompetition), account)
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingScreenshot, setIsUploadingScreenshot] = useState(false);
  const [screenshotError, setScreenshotError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (isUser && account) {
      setFormValues((prev) => applyProfileToForm(prev, account, false));
    }
  }, [isUser, account]);

  // Sync form track if parent triggers a different competition without wiping common fields
  useEffect(() => {
    setFormValues((prev) =>
      prev.competition === initialCompetition
        ? prev
        : { ...prev, competition: initialCompetition }
    );
    setFieldErrors({});
    setSubmitError('');
    setConfirmation(null);
  }, [initialCompetition]);

  // Keep confirmation card visible at the top of the container/modal instead of jumping down
  useEffect(() => {
    if (!confirmation) return;
    const containerEl = containerRef.current;
    if (!containerEl) return;

    window.requestAnimationFrame(() => {
      const modalScrollParent = containerEl.closest('[data-modal-scroll]');
      if (modalScrollParent) {
        modalScrollParent.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        containerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, [confirmation]);

  const scrollTargetIntoView = (fieldName) => {
    const containerEl = containerRef.current;
    if (!containerEl) return;

    window.requestAnimationFrame(() => {
      if (fieldName) {
        const inputEl = containerEl.querySelector(`[name="${fieldName}"]`);
        if (inputEl && typeof inputEl.scrollIntoView === 'function') {
          inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          inputEl.focus?.({ preventScroll: true });
          return;
        }
      }

      const modalScrollParent = containerEl.closest('[data-modal-scroll]');
      if (modalScrollParent) {
        modalScrollParent.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        containerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const isExhibition = formValues.competition === 'exhibition';
  const isHackathon = formValues.competition === 'hackathon';
  const showBankQr = formValues.paymentMethod === 'bank_qr';
  const showCashNote = formValues.paymentMethod === 'cash';
  const showPaymentReference = formValues.paymentMethod === 'bank_qr';

  const handleFieldChange = (event) => {
    const { name, type, value, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: nextValue,
      ...(name === 'paymentMethod' && value === 'cash'
        ? { paymentReference: '', paymentScreenshotUrl: '' }
        : {}),
    }));
    if (name === 'paymentMethod' && value === 'cash') {
      setScreenshotError('');
    }

    // Clear field-level error immediately when user corrects input
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleTrackSwitch = (nextCompetition) => {
    setFormValues((prev) => ({ ...prev, competition: nextCompetition }));
    setFieldErrors({});
    setSubmitError('');
    onCompetitionChange?.(nextCompetition);
  };

  const handleResetForAnother = () => {
    setFormValues(
      applyProfileToForm(createInitialFormState(formValues.competition), account)
    );
    setFieldErrors({});
    setSubmitError('');
    setScreenshotError('');
    setConfirmation(null);
  };

  const handleScreenshotSelected = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setScreenshotError('Please upload a PNG, JPG, or WEBP payment screenshot.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setScreenshotError('Screenshot file size must be 6 MB or smaller.');
      return;
    }

    setScreenshotError('');
    setIsUploadingScreenshot(true);
    try {
      const imageDataUrl = await prepareScreenshotDataUrl(file);
      const uploaded = await uploadPaymentScreenshot({
        imageDataUrl,
        fileName: file.name,
        teamName: formValues.teamName,
      });
      setFormValues((prev) => ({ ...prev, paymentScreenshotUrl: uploaded.url }));
      setFieldErrors((prev) => {
        if (!prev.paymentScreenshotUrl) return prev;
        const copy = { ...prev };
        delete copy.paymentScreenshotUrl;
        return copy;
      });
      onSuccess?.('Payment screenshot uploaded!');
    } catch (err) {
      const msg =
        err?.message ||
        'Unable to upload screenshot right now. You can enter your transaction ID instead.';
      setScreenshotError(msg);
      onError?.(msg);
    } finally {
      setIsUploadingScreenshot(false);
    }
  };

  const handleRemoveScreenshot = () => {
    setFormValues((prev) => ({ ...prev, paymentScreenshotUrl: '' }));
    setScreenshotError('');
  };

  const handleReapplyProfile = () => {
    if (!isUser || !account) return;
    setFormValues((prev) => applyProfileToForm(prev, account, true));
    setFieldErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateRegistrationForm(formValues);
    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      setFieldErrors(validationErrors);
      setSubmitError('Please fix the highlighted fields before submitting.');
      scrollTargetIntoView(errorKeys[0]);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = buildRegistrationPayload(formValues);
      const result = await submitRegistration(payload);

      if (result.autoAccountCreated && result.token && result.account && !isAuthenticated) {
        adoptSession(result.token, result.account);
      }

      setConfirmation({
        registrationCode: result.registrationCode,
        teamName: payload.teamName,
        competitionLabel: COMPETITION_LABELS[payload.competition],
        email: payload.email,
        autoAccountCreated: Boolean(result.autoAccountCreated),
        defaultCredentials: result.defaultCredentials || null,
      });

      onSuccess?.(
        result.autoAccountCreated
          ? `Registration saved (${result.registrationCode})! Default account created with your mobile number as password — please update it in Profile.`
          : `Registration received! Confirmation code: ${result.registrationCode}`
      );
    } catch (error) {
      const message =
        error.message || 'Unable to reach the registration service. Please try again.';
      setSubmitError(message);

      if (error.fieldErrors && typeof error.fieldErrors === 'object') {
        setFieldErrors((prev) => ({ ...prev, ...error.fieldErrors }));
        const firstServerField = Object.keys(error.fieldErrors)[0];
        scrollTargetIntoView(firstServerField);
      } else if (error.field) {
        setFieldErrors((prev) => ({ ...prev, [error.field]: message }));
        scrollTargetIntoView(error.field);
      } else {
        scrollTargetIntoView();
      }

      onError?.(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Confirmation Success State ---
  if (confirmation) {
    return (
      <div ref={containerRef} className="scroll-mt-28 space-y-5 p-5 sm:p-7">
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-[#b8d9cb] bg-[#f0f8f3] p-5 text-[#1f5c3f] dark:border-[#1f6d5c] dark:bg-[#0b2b27] dark:text-[#b7f3e4]"
        >
          <div className="mb-2 flex items-center gap-2.5 text-lg font-extrabold">
            <CheckCircle2 size={22} className="shrink-0 text-[#16877f] dark:text-[#38e1ff]" />
            Registration submitted for committee review
          </div>
          <p className="text-sm leading-relaxed">
            Thank you! Your entry for <strong>{confirmation.competitionLabel}</strong> under
            team <strong>{confirmation.teamName}</strong> has been saved. Please save your
            confirmation code below:
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#9fd0b9] bg-white px-4 py-2.5 font-mono text-base font-bold tracking-wider text-[#174e91] dark:border-[#2a736a] dark:bg-[#071923] dark:text-[#38e1ff]">
            {confirmation.registrationCode}
          </div>
          <p className="mt-3 text-xs text-[#3b6a54] dark:text-[#8fd4c6]">
            A committee contact confirmation will be sent to{' '}
            <strong>{confirmation.email}</strong> once logistics are finalized.
          </p>
        </div>

        {confirmation.autoAccountCreated && confirmation.defaultCredentials && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-[#8dc6e8] bg-[#eef7fd] p-5 text-[#0f2942] dark:border-[#1e5c82] dark:bg-[#07223a] dark:text-[#e2f3ff]"
          >
            <div className="mb-2 flex items-center gap-2 text-base font-extrabold text-[#0f5da8] dark:text-[#5eead4]">
              <KeyRound size={18} className="shrink-0" />
              Your account was created by default
            </div>
            <p className="text-sm leading-relaxed text-[#2f4d68] dark:text-[#cbe7f7]">
              Since you had not signed up before registering, we automatically created a participant
              account for you using your registered email and mobile number:
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 rounded-xl border border-[#cfe3f0] bg-white/85 p-3.5 text-sm sm:grid-cols-2 dark:border-[#1e4a73] dark:bg-[#041628]/85">
              <div>
                <span className="block text-[11px] font-bold tracking-wider text-[#4b6982] uppercase dark:text-[#89b4cf]">
                  Default Email
                </span>
                <strong className="font-mono text-xs break-all text-[#0f2942] sm:text-sm dark:text-white">
                  {confirmation.defaultCredentials.email}
                </strong>
              </div>
              <div>
                <span className="block text-[11px] font-bold tracking-wider text-[#4b6982] uppercase dark:text-[#89b4cf]">
                  Default Password (Mobile Number)
                </span>
                <strong className="font-mono text-xs break-all text-[#0f5da8] sm:text-sm dark:text-[#5eead4]">
                  {confirmation.defaultCredentials.password}
                </strong>
              </div>
            </div>
            <p className="mt-3 text-xs font-semibold text-[#9a5508] dark:text-[#ffd980]">
              Please go to your profile and change your password right away for security.
            </p>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleResetForAnother}
            className="btn-glass min-h-[46px] cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold"
          >
            Submit another entry
          </button>
          <Link
            to={
              confirmation.autoAccountCreated
                ? '/profile#change-password'
                : isUser
                  ? '/profile'
                  : '/register'
            }
            onClick={() => onCancel?.()}
            className={`inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold ${
              confirmation.autoAccountCreated ? 'btn-primary text-white' : 'btn-glass'
            }`}
          >
            {confirmation.autoAccountCreated
              ? 'Go to Profile & Change Password'
              : isUser
                ? 'View My Registrations'
                : 'Status Lookup'}
          </Link>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className={`min-h-[46px] cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold ${
                confirmation.autoAccountCreated
                  ? 'btn-glass'
                  : 'btn-primary text-white'
              }`}
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      noValidate
      className="scroll-mt-28 space-y-5 p-5 sm:p-7"
    >
      {/* Participant Profile Auto-Fill Banner */}
      {isUser && account ? (
        <div className="liquid-glass flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <UserCheck size={18} className="mt-0.5 shrink-0 text-[#0e8599] dark:text-[#5eead4]" />
            <div className="text-xs leading-relaxed text-[#2f4d68] dark:text-[#cbe7f7]">
              <p className="font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                Profile linked: {account.fullName}
              </p>
              <p className="text-[#4b6982] dark:text-[#89b4cf]">
                Your saved details are auto-filled below. Track this entry anytime in your profile.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReapplyProfile}
              className="btn-glass inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold"
            >
              <Sparkles size={13} />
              Re-apply Profile
            </button>
            <Link
              to="/profile"
              onClick={() => onCancel?.()}
              className="btn-glass inline-flex h-9 items-center rounded-full px-3.5 text-xs font-bold"
            >
              My Profile
            </Link>
          </div>
        </div>
      ) : (
        <div className="liquid-glass flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
            <p className="font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              Want auto-fill &amp; live registration tracking?
            </p>
            <p>Sign up or log in to save your team profile and view all submitted programs.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/login"
              onClick={() => onCancel?.()}
              className="btn-glass inline-flex h-9 items-center rounded-full px-4 text-xs font-bold"
            >
              User Login
            </Link>
            <Link
              to="/signup"
              onClick={() => onCancel?.()}
              className="btn-primary inline-flex h-9 items-center rounded-full px-4 text-xs font-bold text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}

      {/* Competition Track Selector */}
      <div className="liquid-glass rounded-2xl p-1.5">
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {Object.entries(COMPETITION_LABELS).map(([key, label]) => {
            const active = formValues.competition === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleTrackSwitch(key)}
                className={`min-h-[44px] cursor-pointer rounded-xl px-4 py-2.5 text-center text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'btn-primary text-white'
                    : 'text-[#4b6982] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:bg-[#0b3152]/70 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Error Banner */}
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#e7b4ae] bg-[#fdf2f0] px-4 py-3 text-sm font-semibold text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215] dark:text-[#ffb4ab]"
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Common Team Leader & Institution Fields */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Team leader full name *" error={fieldErrors.fullName}>
          <input
            name="fullName"
            value={formValues.fullName}
            onChange={handleFieldChange}
            autoComplete="name"
            maxLength={160}
            required
            placeholder="e.g. Vivek Bhatt"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.fullName
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>

        <FormField label="Email address *" error={fieldErrors.email}>
          <input
            name="email"
            type="email"
            value={formValues.email}
            onChange={handleFieldChange}
            autoComplete="email"
            maxLength={254}
            required
            placeholder="example@gmail.com"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.email
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>

        <FormField label="Mobile number *" error={fieldErrors.phone}>
          <input
            name="phone"
            type="tel"
            value={formValues.phone}
            onChange={handleFieldChange}
            autoComplete="tel"
            maxLength={32}
            required
            placeholder="+977 98XXXXXXXX"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.phone
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>

        <FormField label="School or college *" error={fieldErrors.institution}>
          <input
            name="institution"
            value={formValues.institution}
            onChange={handleFieldChange}
            autoComplete="organization"
            maxLength={180}
            required
            placeholder="e.g. Far Western University"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.institution
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>

        <FormField label="Education level *" error={fieldErrors.educationLevel}>
          <GlassSelect
            name="educationLevel"
            value={formValues.educationLevel}
            onChange={handleFieldChange}
            options={REGISTRATION_OPTIONS.educationLevels}
            placeholder="Select your level"
            error={Boolean(fieldErrors.educationLevel)}
            ariaLabel="Education level"
          />
        </FormField>

        <FormField label="District or municipality *" error={fieldErrors.location}>
          <input
            name="location"
            value={formValues.location}
            onChange={handleFieldChange}
            maxLength={120}
            required
            placeholder="e.g. Mahendranagar, Kanchanpur"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.location
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>

        <FormField label="Team name *" error={fieldErrors.teamName} full>
          <input
            name="teamName"
            value={formValues.teamName}
            onChange={handleFieldChange}
            maxLength={120}
            required
            placeholder="e.g. Himalayan Innovators"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.teamName
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>

        <FormField
          label="Other team members"
          error={fieldErrors.teamMembers}
          help="Add your teammates; the team leader is already included above."
          full
        >
          <textarea
            name="teamMembers"
            value={formValues.teamMembers}
            onChange={handleFieldChange}
            maxLength={2000}
            rows={3}
            placeholder="Enter one member name per line (optional)"
            className={`${INPUT_BASE_CLASS} min-h-[88px] resize-y ${
              fieldErrors.teamMembers
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cfe3f0] dark:border-[#1e4a73]'
            }`}
          />
        </FormField>
      </div>

      {/* Dynamic Competition-Specific Fieldset */}
      {isExhibition ? (
        <fieldset className="liquid-glass min-w-0 rounded-2xl p-4 sm:p-5">
          <legend className="px-2 text-sm font-extrabold text-[#0f2942] dark:text-[#ebf8ff]">
            Project Exhibition / Model Making entry
          </legend>
          <p className="mb-4 text-xs leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
            Present a project, prototype or physical model that addresses a real need. Select an
            exhibition theme, explain the problem and how your entry works, and include a demo
            link if available. Team-size and display requirements will be announced by the
            committee.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Competition theme *" error={fieldErrors.theme} full>
              <GlassSelect
                name="theme"
                value={formValues.theme}
                onChange={handleFieldChange}
                options={REGISTRATION_OPTIONS.exhibitionThemes}
                placeholder="Select a theme"
                error={Boolean(fieldErrors.theme)}
                ariaLabel="Exhibition competition theme"
              />
            </FormField>

            <FormField label="Project title *" error={fieldErrors.projectTitle}>
              <input
                name="projectTitle"
                value={formValues.projectTitle}
                onChange={handleFieldChange}
                maxLength={160}
                required
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.projectTitle
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>

            <FormField label="Project area *" error={fieldErrors.projectArea}>
              <GlassSelect
                name="projectArea"
                value={formValues.projectArea}
                onChange={handleFieldChange}
                options={REGISTRATION_OPTIONS.projectAreas}
                placeholder="Select an area"
                error={Boolean(fieldErrors.projectArea)}
                ariaLabel="Project area"
              />
            </FormField>

            <FormField label="Project summary *" error={fieldErrors.projectSummary} full>
              <textarea
                name="projectSummary"
                value={formValues.projectSummary}
                onChange={handleFieldChange}
                maxLength={3000}
                rows={4}
                required
                placeholder="What problem does it address, and how does your project work?"
                className={`${INPUT_BASE_CLASS} min-h-[100px] resize-y ${
                  fieldErrors.projectSummary
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>

            <FormField
              label="Demo or project link"
              error={fieldErrors.demoUrl}
              help="Optional; use an http:// or https:// link."
              full
            >
              <input
                name="demoUrl"
                type="url"
                value={formValues.demoUrl}
                onChange={handleFieldChange}
                maxLength={500}
                placeholder="https://"
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.demoUrl
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>
          </div>
        </fieldset>
      ) : isHackathon ? (
        <fieldset className="liquid-glass min-w-0 rounded-2xl p-4 sm:p-5">
          <legend className="px-2 text-sm font-extrabold text-[#0f2942] dark:text-[#ebf8ff]">
            Idea-verse 2026 ideathon entry
          </legend>
          <p className="mb-4 text-xs leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
            Choose one of the four ideathon themes, describe the real-world problem and who it
            affects, then outline your proposed solution and the tools or technologies you may
            use. Prepare to pitch the idea; team-size and presentation rules will be announced
            by the committee.
          </p>

          <div className="grid grid-cols-1 gap-4">
            <FormField label="Ideathon theme *" error={fieldErrors.preferredTheme}>
              <GlassSelect
                name="preferredTheme"
                value={formValues.preferredTheme}
                onChange={handleFieldChange}
                options={REGISTRATION_OPTIONS.ideathonThemes}
                placeholder="Select a theme"
                error={Boolean(fieldErrors.preferredTheme)}
                ariaLabel="Ideathon theme"
              />
            </FormField>

            <FormField
              label="Problem you want to solve *"
              error={fieldErrors.problemStatement}
            >
              <textarea
                name="problemStatement"
                value={formValues.problemStatement}
                onChange={handleFieldChange}
                maxLength={3000}
                rows={4}
                required
                placeholder="Describe the problem and who it affects."
                className={`${INPUT_BASE_CLASS} min-h-[100px] resize-y ${
                  fieldErrors.problemStatement
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>

            <FormField
              label="Planned tools or technologies *"
              error={fieldErrors.techStack}
            >
              <textarea
                name="techStack"
                value={formValues.techStack}
                onChange={handleFieldChange}
                maxLength={1000}
                rows={3}
                required
                placeholder="For example: web, mobile, IoT, machine learning, or hardware."
                className={`${INPUT_BASE_CLASS} min-h-[88px] resize-y ${
                  fieldErrors.techStack
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>
          </div>
        </fieldset>
      ) : (
        <fieldset className="liquid-glass min-w-0 rounded-2xl p-4 sm:p-5">
          <legend className="px-2 text-sm font-extrabold text-[#0f2942] dark:text-[#ebf8ff]">
            Robotics competition entry
          </legend>
          <p className="mb-4 text-xs leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
            Select a robotics theme and category, name your robot or autonomous system, and
            outline its mechanical build, sensors, and control electronics. Arena dimensions and
            technical inspection rules will be announced by the committee.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Robotics theme *" error={fieldErrors.roboticsTheme} full>
              <GlassSelect
                name="roboticsTheme"
                value={formValues.roboticsTheme}
                onChange={handleFieldChange}
                options={REGISTRATION_OPTIONS.roboticsThemes}
                placeholder="Select a theme"
                error={Boolean(fieldErrors.roboticsTheme)}
                ariaLabel="Robotics theme"
              />
            </FormField>

            <FormField label="Bot / system name *" error={fieldErrors.robotName}>
              <input
                name="robotName"
                value={formValues.robotName}
                onChange={handleFieldChange}
                maxLength={160}
                required
                placeholder="e.g. Pulse-X Autonomous"
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.robotName
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>

            <FormField label="Robotics category *" error={fieldErrors.roboticsCategory}>
              <GlassSelect
                name="roboticsCategory"
                value={formValues.roboticsCategory}
                onChange={handleFieldChange}
                options={REGISTRATION_OPTIONS.roboticsCategories}
                placeholder="Select a category"
                error={Boolean(fieldErrors.roboticsCategory)}
                ariaLabel="Robotics category"
              />
            </FormField>

            <FormField
              label="Robot specs & design summary *"
              error={fieldErrors.robotSummary}
              full
            >
              <textarea
                name="robotSummary"
                value={formValues.robotSummary}
                onChange={handleFieldChange}
                maxLength={3000}
                rows={4}
                required
                placeholder="Describe microcontroller, sensors, actuators, power source, and arena strategy."
                className={`${INPUT_BASE_CLASS} min-h-[100px] resize-y ${
                  fieldErrors.robotSummary
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>

            <FormField
              label="Test video or repository link"
              error={fieldErrors.demoUrl}
              help="Optional; use an http:// or https:// link."
              full
            >
              <input
                name="demoUrl"
                type="url"
                value={formValues.demoUrl}
                onChange={handleFieldChange}
                maxLength={500}
                placeholder="https://"
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.demoUrl
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cfe3f0] dark:border-[#1e4a73]'
                }`}
              />
            </FormField>
          </div>
        </fieldset>
      )}

      {/* Payment Section */}
      <fieldset className="liquid-glass min-w-0 rounded-2xl p-4 sm:p-5">
        <legend className="px-2 text-sm font-extrabold text-[#0f2942] dark:text-[#ebf8ff]">
          Registration payment
        </legend>
        <p className="mb-4 text-xs leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
          <strong className="text-[#0f2942] dark:text-white">
            Registration fee: NPR 2,000.
          </strong>{' '}
          Payment is accepted via <strong className="text-[#0f2942] dark:text-white">Cash / on-site</strong>{' '}
          or <strong className="text-[#0f2942] dark:text-white">Bank QR</strong> only. Please verify the
          official committee account details before confirming a QR transfer.
        </p>

        <div className="space-y-4">
          <div>
            <span className="mb-2 block text-[0.88rem] font-bold text-[#0f2942] dark:text-[#d8effc]">
              Payment method *
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {REGISTRATION_OPTIONS.paymentMethods.map((opt) => {
                const selected = formValues.paymentMethod === opt.value;
                const Icon = opt.value === 'bank_qr' ? QrCode : Banknote;
                const subtitle =
                  opt.value === 'bank_qr'
                    ? 'Scan official Bank QR below'
                    : 'Pay NPR 2,000 at the venue desk';

                return (
                  <label
                    key={opt.value}
                    className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                      selected
                        ? 'border-[#0e8599] bg-[#ebf9fa]/90 text-[#0f5da8] ring-2 ring-[#0e8599]/25 dark:border-[#5eead4] dark:bg-[#083047]/85 dark:text-[#ebf8ff] dark:ring-[#5eead4]/25'
                        : fieldErrors.paymentMethod
                          ? 'border-[#b94a3b] bg-white/85 hover:border-[#0e8599] dark:border-[#ff8a80] dark:bg-[#061c33]/80'
                          : 'border-[#cfe3f0] bg-white/80 hover:border-[#0e8599]/70 dark:border-[#1e4a73] dark:bg-[#061c33]/80 dark:hover:border-[#38bdf8]/70'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.value}
                      checked={selected}
                      onChange={handleFieldChange}
                      className="sr-only"
                    />
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        selected
                          ? 'btn-primary text-white'
                          : 'bg-[#e0f2fe] text-[#0f5da8] dark:bg-[#0c3559] dark:text-[#5eead4]'
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                        {opt.label}
                      </span>
                      <span className="block text-xs text-[#4b6982] dark:text-[#89b4cf]">
                        {subtitle}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            {fieldErrors.paymentMethod && (
              <span
                role="alert"
                className="mt-1.5 block text-xs font-semibold text-[#b94a3b] dark:text-[#ff8a80]"
              >
                {fieldErrors.paymentMethod}
              </span>
            )}
          </div>

          {showBankQr ? (
            <div
              className={`flex flex-col items-center gap-4 rounded-2xl border p-4 sm:flex-row sm:items-start ${
                showPaymentReference
                  ? 'border-[#0e8599]/60 bg-[#ebf9fa]/80 dark:border-[#5eead4]/50 dark:bg-[#083047]/80'
                  : 'border-[#cfe3f0] bg-white/60 dark:border-[#1c4b75] dark:bg-[#051d36]/70'
              }`}
            >
              <div className="shrink-0 rounded-2xl border border-[#cfe3f0] bg-white p-2.5 shadow-xs">
                <img
                  src="/payment-qr.svg"
                  alt="Official PRATIGYA 2.0 Bank QR code for NPR 2,000 registration fee"
                  className="h-40 w-40 object-contain"
                />
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <span className="inline-block rounded-full bg-[#e0f4f5] px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-[#0e8599] uppercase dark:bg-[#0a364d] dark:text-[#5eead4]">
                  Bank QR · NPR 2,000
                </span>
                <h4 className="font-display text-base font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                  Scan Bank QR to pay registration fee
                </h4>
                <ul className="space-y-1 text-xs leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
                  <li>• Scan using your mobile banking or ConnectIPS app.</li>
                  <li>• Include your <strong className="text-[#0f2942] dark:text-white">Team Name</strong> in the payment remarks.</li>
                  <li>• Confirm the official SOES / PRATIGYA 2.0 account name before paying.</li>
                </ul>
              </div>
            </div>
          ) : showCashNote ? (
            <div className="rounded-xl border border-[#cfe3f0] bg-white/60 px-4 py-3 text-xs leading-relaxed text-[#2f4d68] dark:border-[#1c4b75] dark:bg-[#051d36]/70 dark:text-[#cbe7f7]">
              <strong className="text-[#0f2942] dark:text-white">Cash / on-site selected:</strong>{' '}
              Complete your registration now and pay <strong>NPR 2,000</strong> in cash at the
              SOES / PRATIGYA 2.0 registration desk using your confirmation code.
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-[#b6d5ea] bg-white/45 px-4 py-3 text-xs text-[#4b6982] dark:border-[#1e4a73] dark:bg-[#051d36]/55 dark:text-[#89b4cf]">
              Select <strong>Cash / on-site</strong> or <strong>Bank QR</strong> above to view
              payment instructions (the Bank QR code will appear when Bank QR is selected).
            </p>
          )}

          {showPaymentReference && (
            <div className="space-y-4">
              <FormField
                label="Bank QR transaction / reference number (optional)"
                error={fieldErrors.paymentReference}
                help="Enter your transaction reference ID, or upload your payment screenshot below (either is optional)."
                full
              >
                <input
                  name="paymentReference"
                  value={formValues.paymentReference}
                  onChange={handleFieldChange}
                  maxLength={120}
                  placeholder="Enter Bank QR reference / transaction ID if already paid"
                  className={`${INPUT_BASE_CLASS} border-[#cfe3f0] dark:border-[#1e4a73]`}
                />
              </FormField>

              <div className="flex min-w-0 flex-col gap-1.5 text-[0.88rem] font-bold text-[#0f2942] dark:text-[#d8effc]">
                <span>Payment screenshot (optional)</span>
                <input
                  ref={screenshotInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleScreenshotSelected}
                  className="sr-only"
                />

                {formValues.paymentScreenshotUrl ? (
                  <div className="flex flex-col gap-3 rounded-2xl border border-[#9fd0b9] bg-[#eefaf3]/85 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1f7a5c] dark:bg-[#09291e]/75">
                    <div className="flex items-center gap-3 min-w-0">
                      <a
                        href={formValues.paymentScreenshotUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 overflow-hidden rounded-xl border border-[#cfe3f0] bg-white dark:border-[#1e4a73]"
                      >
                        <img
                          src={formValues.paymentScreenshotUrl}
                          alt="Uploaded Bank QR payment proof"
                          className="h-16 w-16 object-cover"
                        />
                      </a>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#1a6342] dark:text-[#6ee7b7]">
                          <CheckCircle2 size={14} className="shrink-0" />
                          Payment screenshot uploaded
                        </p>
                        <a
                          href={formValues.paymentScreenshotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0f5da8] underline dark:text-[#5eead4]"
                        >
                          Preview uploaded image <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isUploadingScreenshot}
                        onClick={() => screenshotInputRef.current?.click()}
                        className="btn-glass inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold"
                      >
                        <ImagePlus size={14} />
                        Replace
                      </button>
                      <button
                        type="button"
                        disabled={isUploadingScreenshot}
                        onClick={handleRemoveScreenshot}
                        className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#e7b4ae] bg-white/80 px-3 text-xs font-bold text-[#9f2d2d] transition-colors hover:bg-[#fdf2f0] dark:border-[#9e3a33] dark:bg-[#311215]/70 dark:text-[#ffb4ab]"
                      >
                        <Trash2 size={13} />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isUploadingScreenshot}
                    onClick={() => screenshotInputRef.current?.click()}
                    className="flex min-h-[76px] w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed border-[#8dc6e8] bg-white/65 px-4 py-3 text-center transition-colors hover:border-[#0e8599] hover:bg-white/90 disabled:cursor-wait disabled:opacity-75 dark:border-[#1e5c82] dark:bg-[#051d36]/75 dark:hover:border-[#5eead4]"
                  >
                    {isUploadingScreenshot ? (
                      <>
                        <Loader2
                          size={18}
                          className="shrink-0 animate-spin text-[#0e8599] dark:text-[#5eead4]"
                        />
                        <span className="text-xs font-bold text-[#0f5da8] dark:text-[#5eead4]">
                          Uploading payment screenshot…
                        </span>
                      </>
                    ) : (
                      <>
                        <ImagePlus
                          size={20}
                          className="shrink-0 text-[#0f5da8] dark:text-[#5eead4]"
                        />
                        <span className="text-left text-xs font-semibold text-[#2f4d68] dark:text-[#cbe7f7]">
                          <strong className="block text-[#0f2942] dark:text-white">
                            Click to upload payment screenshot
                          </strong>
                          PNG, JPG, or WEBP (hosted via ImageKit)
                        </span>
                      </>
                    )}
                  </button>
                )}

                {(screenshotError || fieldErrors.paymentScreenshotUrl) && (
                  <span
                    role="alert"
                    className="text-xs font-semibold text-[#b94a3b] dark:text-[#ff8a80]"
                  >
                    {screenshotError || fieldErrors.paymentScreenshotUrl}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </fieldset>

      {/* Consent Checkbox */}
      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-[0.85rem] text-[#4b6982] dark:text-[#cbe7f7]">
          <input
            type="checkbox"
            name="consent"
            checked={formValues.consent}
            onChange={handleFieldChange}
            className="mt-1 h-4 w-4 shrink-0 accent-[#0e8599] dark:accent-[#5eead4]"
          />
          <span>
            I agree that the organizing committee may use these details to review and contact me
            about this registration.
          </span>
        </label>
        {fieldErrors.consent && (
          <p
            role="alert"
            className="mt-1 text-xs font-semibold text-[#b94a3b] dark:text-[#ff8a80]"
          >
            {fieldErrors.consent}
          </p>
        )}
      </div>

      {/* Form Action Buttons */}
      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="btn-glass min-h-[46px] cursor-pointer rounded-full px-6 py-3 text-sm font-bold disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting || isUploadingScreenshot}
          className="btn-primary inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting && <Loader2 size={16} className="animate-spin" />}
          {isSubmitting
            ? 'Submitting…'
            : isUploadingScreenshot
              ? 'Uploading screenshot…'
              : 'Submit registration'}
        </button>
      </div>
    </form>
  );
}
