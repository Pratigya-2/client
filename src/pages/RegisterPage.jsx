import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import RegistrationSection from '../components/RegistrationSection.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';
import GuidelinesSection from '../components/GuidelinesSection.jsx';
import { COMPETITION_LABELS } from '../data/festData.js';
import { fetchRegistrations } from '../services/registrationApi.js';

const VALID_TRACKS = ['exhibition', 'hackathon', 'robotics'];

/**
 * Dedicated Registration Page (`/register`).
 * Hosts the track selector, full interactive RegistrationForm for all three competitions,
 * a live confirmation-code status lookup, and participation guidelines.
 */
export default function RegisterPage({ onSuccess, onError }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const trackParam = searchParams.get('track');
  const resolvedInitial = VALID_TRACKS.includes(trackParam) ? trackParam : 'exhibition';

  const [selectedTrack, setSelectedTrack] = useState(resolvedInitial);
  const [lookupCode, setLookupCode] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState('');
  const [isLookingUp, setIsLookingUp] = useState(false);

  useEffect(() => {
    if (VALID_TRACKS.includes(trackParam) && trackParam !== selectedTrack) {
      setSelectedTrack(trackParam);
    }
  }, [trackParam, selectedTrack]);

  const handleTrackChange = (nextTrack) => {
    setSelectedTrack(nextTrack);
    setSearchParams({ track: nextTrack });
  };

  const handleStatusLookup = async (event) => {
    event.preventDefault();
    const trimmed = lookupCode.trim().toUpperCase();
    setLookupError('');
    setLookupResult(null);

    if (!trimmed) {
      setLookupError('Enter your registration code (e.g. PRT-EXH-A1B2C3).');
      return;
    }

    setIsLookingUp(true);
    try {
      const response = await fetchRegistrations({ search: trimmed, limit: 5 });
      const exactMatch = (response.data || []).find(
        (item) => item.registrationCode?.toUpperCase() === trimmed
      );
      if (!exactMatch) {
        setLookupError(`No registration found matching code "${trimmed}".`);
      } else {
        setLookupResult(exactMatch);
      }
    } catch (error) {
      setLookupError(
        error.message || 'Unable to connect to the registration service right now.'
      );
    } finally {
      setIsLookingUp(false);
    }
  };

  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="TEAM REGISTRATION"
        title="Register for PRATIGYA 2.0"
        description="Complete your team entry directly on our platform for Project Exhibition & Model Making, Idea-verse 2026, or Robotics. Registration fee: NPR 2,000."
        badge="FEE // NPR 2,000"
        currentLabel="Register"
      />

      <RegistrationSection
        onRegister={handleTrackChange}
        activeCompetition={selectedTrack}
      />

      {/* Full Embedded Registration Form */}
      <section className="mx-auto max-w-[1200px] px-[5vw] py-4 sm:py-6">
        <div className="rv overflow-hidden rounded-3xl border border-[#dce5ef] bg-white shadow-[0_14px_44px_rgba(24,49,78,0.06)] dark:border-[#1f3463] dark:bg-[#08122e]/90 dark:shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
          <div className="border-b border-[#e7edf2] bg-[#f8fbfe] px-5 py-4 sm:px-7 sm:py-5 dark:border-[#1f3463] dark:bg-[#0b193d]/80">
            <h2 className="font-display text-xl font-bold text-[#203d5c] sm:text-2xl dark:text-[#eef4ff]">
              {COMPETITION_LABELS[selectedTrack]} · Official Form
            </h2>
            <p className="mt-1 text-xs text-[#5d6e83] sm:text-sm dark:text-[#93a7cf]">
              All submissions are stored for organizing committee verification and assigned a unique tracking code.
            </p>
          </div>

          <RegistrationForm
            initialCompetition={selectedTrack}
            onCompetitionChange={handleTrackChange}
            onSuccess={onSuccess}
            onError={onError}
          />
        </div>
      </section>

      {/* Confirmation Code Status Lookup */}
      <section className="mx-auto max-w-[1200px] px-[5vw] py-10">
        <div className="rv rounded-3xl border border-[#dce5ef] bg-white p-6 shadow-xs sm:p-8 dark:border-[#1f3463] dark:bg-[#08122e]/85">
          <div className="max-w-xl">
            <p className="mb-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#16877f] uppercase dark:text-[#38e1ff]">
              TRACK APPLICATION
            </p>
            <h3 className="font-display text-xl font-bold text-[#203d5c] dark:text-[#eef4ff]">
              Check registration status
            </h3>
            <p className="mt-1 text-sm text-[#5d6e83] dark:text-[#93a7cf]">
              Already submitted your team entry? Enter your confirmation code (e.g.{' '}
              <code className="font-mono text-xs">PRT-EXH-XXXXXX</code>) to verify its committee review status.
            </p>
          </div>

          <form
            onSubmit={handleStatusLookup}
            className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder="Enter confirmation code (e.g. PRT-ROB-9F4E2D)"
              aria-label="Registration confirmation code"
              className="w-full max-w-md rounded-full border border-[#cbd9e6] bg-[#f8fbfe] px-4 py-2.5 font-mono text-sm font-semibold text-[#203d5c] uppercase focus:border-[#16877f] focus:outline-none dark:border-[#243d70] dark:bg-[#0c1a3e] dark:text-[#eef4ff] dark:focus:border-[#38e1ff]"
            />
            <button
              type="submit"
              disabled={isLookingUp}
              className="btn-primary inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              <Search size={15} />
              {isLookingUp ? 'Checking…' : 'Verify code'}
            </button>
          </form>

          {lookupError && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#e7b4ae] bg-[#fdf2f0] px-4 py-3 text-sm font-semibold text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215] dark:text-[#ffb4ab]">
              <AlertCircle size={17} className="shrink-0" />
              <span>{lookupError}</span>
            </div>
          )}

          {lookupResult && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#b8d9cb] bg-[#f0f8f3] p-4 text-sm text-[#1f5c3f] dark:border-[#1f6d5c] dark:bg-[#0b2b27] dark:text-[#b7f3e4]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#16877f] dark:text-[#38e1ff]" />
                <div>
                  <p className="font-bold">
                    {lookupResult.teamName} ({lookupResult.registrationCode})
                  </p>
                  <p className="text-xs opacity-90">
                    Track: {COMPETITION_LABELS[lookupResult.competition] || lookupResult.competition} ·{' '}
                    Institution: {lookupResult.institution}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#9fd0b9] bg-white px-3 py-1 font-mono text-xs font-bold uppercase text-[#174e91] dark:border-[#2a736a] dark:bg-[#071923] dark:text-[#38e1ff]">
                {String(lookupResult.status || 'pending_review').replace('_', ' ')}
              </span>
            </div>
          )}
        </div>
      </section>

      <GuidelinesSection />
    </div>
  );
}
