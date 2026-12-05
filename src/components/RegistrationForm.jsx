import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  Loader2,
  QrCode,
  Banknote,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  COMPETITION_LABELS,
  REGISTRATION_OPTIONS,
} from '../data/festData.js';
import { submitRegistration } from '../services/registrationApi.js';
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

/**
 * Reusable field wrapper rendering label, input control, helper text, and validation error.
 */
function FormField({ label, error, help, full = false, children }) {
  return (
    <label
      className={`flex flex-col gap-1.5 text-[0.88rem] font-bold text-[#29445f] dark:text-[#d5e3ff] ${
        full ? 'sm:col-span-2' : ''
      }`}
    >
      <span>{label}</span>
      {children}
      {help && (
        <span className="text-xs font-normal text-[#65798b] dark:text-[#93a7cf]">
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
    </label>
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
  const { account, isUser } = useAuth();
  const containerRef = useRef(null);
  const [formValues, setFormValues] = useState(() =>
    applyProfileToForm(createInitialFormState(initialCompetition), account)
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      ...(name === 'paymentMethod' && value === 'cash' ? { paymentReference: '' } : {}),
    }));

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
    setConfirmation(null);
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

      setConfirmation({
        registrationCode: result.registrationCode,
        teamName: payload.teamName,
        competitionLabel: COMPETITION_LABELS[payload.competition],
        email: payload.email,
      });

      onSuccess?.(
        `Registration received! Confirmation code: ${result.registrationCode}`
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

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleResetForAnother}
            className="btn-glass min-h-[46px] cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold"
          >
            Submit another entry
          </button>
          <Link
            to={isUser ? '/profile' : '/register'}
            onClick={() => onCancel?.()}
            className="btn-glass inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold"
          >
            {isUser ? 'View My Registrations' : 'Status Lookup'}
          </Link>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn-primary min-h-[46px] cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold text-white"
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
            placeholder="e.g. Aarav Bist"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.fullName
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cbd9e6] dark:border-[#243d70]'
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
            placeholder="name@college.edu.np"
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.email
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                : 'border-[#cbd9e6] dark:border-[#243d70]'
            }`}
          />
        </FormField>

        <FormField label="Education level *" error={fieldErrors.educationLevel}>
          <select
            name="educationLevel"
            value={formValues.educationLevel}
            onChange={handleFieldChange}
            required
            className={`${INPUT_BASE_CLASS} ${
              fieldErrors.educationLevel
                ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                : 'border-[#cbd9e6] dark:border-[#243d70]'
            }`}
          >
            <option value="">Select your level</option>
            {REGISTRATION_OPTIONS.educationLevels.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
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
                : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                : 'border-[#cbd9e6] dark:border-[#243d70]'
            }`}
          />
        </FormField>
      </div>

      {/* Dynamic Competition-Specific Fieldset */}
      {isExhibition ? (
        <fieldset className="liquid-glass rounded-2xl p-4 sm:p-5">
          <legend className="px-2 text-sm font-extrabold text-[#203d5c] dark:text-[#eef4ff]">
            Project Exhibition / Model Making entry
          </legend>
          <p className="mb-4 text-xs leading-relaxed text-[#53677f] dark:text-[#93a7cf]">
            Present a project, prototype or physical model that addresses a real need. Select an
            exhibition theme, explain the problem and how your entry works, and include a demo
            link if available. Team-size and display requirements will be announced by the
            committee.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Competition theme *" error={fieldErrors.theme} full>
              <select
                name="theme"
                value={formValues.theme}
                onChange={handleFieldChange}
                required
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.theme
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              >
                <option value="">Select a theme</option>
                {REGISTRATION_OPTIONS.exhibitionThemes.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              />
            </FormField>

            <FormField label="Project area *" error={fieldErrors.projectArea}>
              <select
                name="projectArea"
                value={formValues.projectArea}
                onChange={handleFieldChange}
                required
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.projectArea
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              >
                <option value="">Select an area</option>
                {REGISTRATION_OPTIONS.projectAreas.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              />
            </FormField>
          </div>
        </fieldset>
      ) : isHackathon ? (
        <fieldset className="liquid-glass rounded-2xl p-4 sm:p-5">
          <legend className="px-2 text-sm font-extrabold text-[#203d5c] dark:text-[#eef4ff]">
            Idea-verse 2026 ideathon entry
          </legend>
          <p className="mb-4 text-xs leading-relaxed text-[#53677f] dark:text-[#93a7cf]">
            Choose one of the four ideathon themes, describe the real-world problem and who it
            affects, then outline your proposed solution and the tools or technologies you may
            use. Prepare to pitch the idea; team-size and presentation rules will be announced
            by the committee.
          </p>

          <div className="grid grid-cols-1 gap-4">
            <FormField label="Ideathon theme *" error={fieldErrors.preferredTheme}>
              <select
                name="preferredTheme"
                value={formValues.preferredTheme}
                onChange={handleFieldChange}
                required
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.preferredTheme
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              >
                <option value="">Select a theme</option>
                {REGISTRATION_OPTIONS.ideathonThemes.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              />
            </FormField>
          </div>
        </fieldset>
      ) : (
        <fieldset className="liquid-glass rounded-2xl p-4 sm:p-5">
          <legend className="px-2 text-sm font-extrabold text-[#203d5c] dark:text-[#eef4ff]">
            Robotics competition entry
          </legend>
          <p className="mb-4 text-xs leading-relaxed text-[#53677f] dark:text-[#93a7cf]">
            Select a robotics theme and category, name your robot or autonomous system, and
            outline its mechanical build, sensors, and control electronics. Arena dimensions and
            technical inspection rules will be announced by the committee.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Robotics theme *" error={fieldErrors.roboticsTheme} full>
              <select
                name="roboticsTheme"
                value={formValues.roboticsTheme}
                onChange={handleFieldChange}
                required
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.roboticsTheme
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              >
                <option value="">Select a theme</option>
                {REGISTRATION_OPTIONS.roboticsThemes.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              />
            </FormField>

            <FormField label="Robotics category *" error={fieldErrors.roboticsCategory}>
              <select
                name="roboticsCategory"
                value={formValues.roboticsCategory}
                onChange={handleFieldChange}
                required
                className={`${INPUT_BASE_CLASS} ${
                  fieldErrors.roboticsCategory
                    ? 'border-[#b94a3b] dark:border-[#ff8a80]'
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              >
                <option value="">Select a category</option>
                {REGISTRATION_OPTIONS.roboticsCategories.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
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
                    : 'border-[#cbd9e6] dark:border-[#243d70]'
                }`}
              />
            </FormField>
          </div>
        </fieldset>
      )}

      {/* Payment Section */}
      <fieldset className="liquid-glass rounded-2xl p-4 sm:p-5">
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
            <span className="mb-2 block text-[0.88rem] font-bold text-[#29445f] dark:text-[#d5e3ff]">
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
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                      selected
                        ? 'border-[#16877f] bg-[#f0f8f6] text-[#174e91] ring-2 ring-[#16877f]/25 dark:border-[#38e1ff] dark:bg-[#0f2652] dark:text-[#eef4ff] dark:ring-[#38e1ff]/30'
                        : fieldErrors.paymentMethod
                          ? 'border-[#b94a3b] bg-white hover:border-[#16877f] dark:border-[#ff8a80] dark:bg-[#0c1a3e]'
                          : 'border-[#cbd9e6] bg-white hover:border-[#16877f]/70 dark:border-[#243d70] dark:bg-[#0c1a3e] dark:hover:border-[#38e1ff]/60'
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
                          ? 'bg-[#16877f] text-white dark:bg-[#38e1ff] dark:text-[#041024]'
                          : 'bg-[#edf4f8] text-[#174e91] dark:bg-[#142b5d] dark:text-[#9ec5ff]'
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-[#203d5c] dark:text-[#eef4ff]">
                        {opt.label}
                      </span>
                      <span className="block text-xs text-[#5d6e83] dark:text-[#93a7cf]">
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
            <FormField
              label="Bank QR transaction / reference number"
              error={fieldErrors.paymentReference}
              help="Optional. Add the transaction reference after scanning the Bank QR."
              full
            >
              <input
                name="paymentReference"
                value={formValues.paymentReference}
                onChange={handleFieldChange}
                maxLength={120}
                placeholder="Enter Bank QR reference / transaction ID if already paid"
                className={`${INPUT_BASE_CLASS} border-[#cbd9e6] dark:border-[#243d70]`}
              />
            </FormField>
          )}
        </div>
      </fieldset>

      {/* Consent Checkbox */}
      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-[0.85rem] text-[#53677f] dark:text-[#c9dbff]">
          <input
            type="checkbox"
            name="consent"
            checked={formValues.consent}
            onChange={handleFieldChange}
            className="mt-1 h-4 w-4 shrink-0 accent-[#176f83] dark:accent-[#38e1ff]"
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
          disabled={isSubmitting}
          className="btn-primary inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting && <Loader2 size={16} className="animate-spin" />}
          {isSubmitting ? 'Submitting…' : 'Submit registration'}
        </button>
      </div>
    </form>
  );
}
