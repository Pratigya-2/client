import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Image as ImageIcon,
  LayoutList,
  Loader2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Table2,
  Users,
  XCircle,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import GlassSelect from '../components/GlassSelect.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { COMPETITION_LABELS } from '../data/festData.js';
import {
  fetchRegistrations,
  updateRegistrationStatus,
} from '../services/registrationApi.js';
import {
  buildTeamMailtoHref,
  downloadCsvFile,
  downloadExcelWorkbook,
  getExcelColumnLetter,
  REGISTRATION_TABLE_COLUMNS,
  STATUS_LABELS,
} from '../utils/excelExport.js';

const STATUS_BADGE_STYLES = {
  pending_review:
    'border-[#e6c57d] bg-[#fef9ec]/90 text-[#8a6110] dark:border-[#b58b35]/50 dark:bg-[#2a200b]/85 dark:text-[#ffd980]',
  approved:
    'border-[#9fd0b9] bg-[#eefaf3]/90 text-[#1a6342] dark:border-[#1f7a5c] dark:bg-[#09291e]/85 dark:text-[#6ee7b7]',
  rejected:
    'border-[#e7b4ae] bg-[#fdf2f0]/90 text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215]/85 dark:text-[#ffb4ab]',
};

/**
 * Formats ISO timestamps into readable local Nepal/browser date-time strings.
 */
function formatDateTime(isoString) {
  if (!isoString) return '—';
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return isoString;
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(parsed);
}

/**
 * Committee Admin Registration Management Page (`/admin`).
 * Strictly gated behind authenticated `role === 'admin'` credentials.
 */
export default function AdminPage({ onSuccess, onError }) {
  const { account, isAuthenticated, isAdmin, isLoadingAuth, logout } = useAuth();

  const [registrations, setRegistrations] = useState([]);
  const [statusSummary, setStatusSummary] = useState({
    total: 0,
    pending_review: 0,
    approved: 0,
    rejected: 0,
  });
  const [trackSummary, setTrackSummary] = useState({
    total: 0,
    exhibition: 0,
    hackathon: 0,
    robotics: 0,
  });
  const [totalUsers, setTotalUsers] = useState(0);

  const [viewMode, setViewMode] = useState('list'); // 'list' | 'excel'
  const [competitionFilter, setCompetitionFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState(() => new Set());
  const [updatingId, setUpdatingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const loadRegistrations = useCallback(async () => {
    if (!isAdmin) return;
    setIsLoading(true);
    setLoadError('');
    try {
      const result = await fetchRegistrations({
        competition: competitionFilter,
        status: statusFilter,
        search: searchQuery.trim(),
        limit: 200,
      });
      setRegistrations(result.data || []);
      if (result.statusSummary) {
        setStatusSummary(result.statusSummary);
      }
      if (result.summary) {
        setTrackSummary(result.summary);
      }
      if (typeof result.userSummary?.totalUsers === 'number') {
        setTotalUsers(result.userSummary.totalUsers);
      }
    } catch (error) {
      setLoadError(
        error.message || 'Unable to connect to the backend API to load registrations.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [isAdmin, competitionFilter, statusFilter, searchQuery]);

  useEffect(() => {
    if (isLoadingAuth || !isAdmin) return undefined;
    const timer = window.setTimeout(() => {
      loadRegistrations();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [isLoadingAuth, isAdmin, loadRegistrations]);

  const handleStatusUpdate = async (registration, nextStatus) => {
    if (!registration?.id || updatingId === registration.id) return;
    setUpdatingId(registration.id);
    try {
      const result = await updateRegistrationStatus(registration.id, nextStatus);
      onSuccess?.(result.message || 'Status updated successfully.');
      await loadRegistrations();
    } catch (error) {
      onError?.(error.message || 'Failed to update registration status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const toggleDetails = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDownloadExcel = () => {
    if (!registrations.length) {
      onError?.('No matching registrations to export right now.');
      return;
    }
    downloadExcelWorkbook(registrations);
    onSuccess?.(`Downloaded Excel file (${registrations.length} registrations).`);
  };

  const handleDownloadCsv = () => {
    if (!registrations.length) {
      onError?.('No matching registrations to export right now.');
      return;
    }
    downloadCsvFile(registrations);
    onSuccess?.(`Downloaded CSV file (${registrations.length} registrations).`);
  };

  const statCards = useMemo(
    () => [
      {
        id: '',
        label: 'Total Requests',
        value: statusSummary.total,
        accent: 'border-l-[#0f5da8] dark:border-l-[#38bdf8]',
        valueClass: 'text-[#0f5da8] dark:text-[#7dd3fc]',
      },
      {
        id: 'pending_review',
        label: 'Pending Review',
        value: statusSummary.pending_review,
        accent: 'border-l-[#b58b35] dark:border-l-[#fbbf24]',
        valueClass: 'text-[#9e7217] dark:text-[#fcd34d]',
      },
      {
        id: 'approved',
        label: 'Approved',
        value: statusSummary.approved,
        accent: 'border-l-[#0e8599] dark:border-l-[#5eead4]',
        valueClass: 'text-[#0e8599] dark:text-[#5eead4]',
      },
      {
        id: 'rejected',
        label: 'Declined',
        value: statusSummary.rejected,
        accent: 'border-l-[#b94a3b] dark:border-l-[#f87171]',
        valueClass: 'text-[#b94a3b] dark:text-[#fca5a5]',
      },
    ],
    [statusSummary]
  );

  if (isLoadingAuth) {
    return (
      <div className="page-enter mx-auto flex min-h-[65vh] max-w-[1200px] items-center justify-center px-[5vw] py-20">
        <div className="liquid-glass inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold text-[#0f2942] dark:text-[#ebf8ff]">
          <Loader2 size={18} className="animate-spin text-[#0e8599] dark:text-[#5eead4]" />
          Verifying administrator session…
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login?role=admin&redirect=/admin" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="page-enter">
        <PageHeader
          eyebrow="Access Restricted"
          title="Committee Admin Only"
          description="This portal is reserved for authorized PRATIGYA 2.0 organizing committee administrators."
          badge="Protected"
          currentLabel="Admin Panel"
        />
        <section className="mx-auto max-w-[680px] px-[5vw] py-12">
          <div className="liquid-glass rounded-3xl p-6 text-center sm:p-8">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#fdf2f0] text-[#b94a3b] dark:bg-[#311215]/80 dark:text-[#fca5a5]">
              <Lock size={24} />
            </div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              Permission Denied
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
              You are currently signed in as a participant account (
              <strong className="text-[#0f2942] dark:text-white">{account?.email}</strong>).
              Participant accounts cannot access the committee management dashboard.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/profile"
                className="btn-primary inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-bold text-white"
              >
                Go to My Profile
              </Link>
              <Link
                to="/login?role=admin&redirect=/admin"
                className="btn-glass inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-bold"
              >
                Switch to Admin Login
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="Committee Portal"
        title="Registration Management"
        description="Review incoming competition requests, approve or decline entries, email teams directly in your mail app, and view or download all records in Excel format."
        badge="Admin · SOES FWU"
        currentLabel="Admin Panel"
      />

      <section className="mx-auto max-w-[1240px] space-y-6 px-[5vw] py-10 sm:py-12">
        {/* Active Admin Session Banner */}
        <div className="liquid-glass flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-sm">
            <ShieldCheck size={18} className="shrink-0 text-[#0e8599] dark:text-[#5eead4]" />
            <span className="text-[#4b6982] dark:text-[#89b4cf]">
              Signed in as{' '}
              <strong className="text-[#0f2942] dark:text-[#ebf8ff]">
                Committee Administrator
              </strong>{' '}
              ({account?.email})
            </span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="btn-glass inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold text-[#b94a3b] dark:text-[#fca5a5]"
          >
            <LogOut size={14} />
            Log out Admin
          </button>
        </div>

        {/* Status KPI Summary Cards + Total Registered Users */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
          {statCards.map((card) => {
            const isActive = statusFilter === card.id;
            return (
              <button
                key={card.label}
                type="button"
                onClick={() => setStatusFilter(card.id)}
                className={`liquid-glass liquid-glass-hover cursor-pointer rounded-2xl border-l-4 p-4 text-left transition-all hover:-translate-y-0.5 sm:p-5 ${card.accent} ${
                  isActive
                    ? 'ring-2 ring-[#0e8599]/40 dark:ring-[#5eead4]/40'
                    : ''
                }`}
              >
                <span className="block text-xs font-bold tracking-wider text-[#4b6982] uppercase dark:text-[#89b4cf]">
                  {card.label}
                </span>
                <strong
                  className={`font-display mt-1.5 block text-2xl font-extrabold tabular-nums sm:text-3xl ${card.valueClass}`}
                >
                  {card.value}
                </strong>
              </button>
            );
          })}

          {/* Total Registered Users Card */}
          <div className="liquid-glass col-span-2 rounded-2xl border-l-4 border-l-[#0f5da8] p-4 sm:col-span-1 sm:p-5 dark:border-l-[#5eead4]">
            <span className="flex items-center justify-between gap-2 text-xs font-bold tracking-wider text-[#4b6982] uppercase dark:text-[#89b4cf]">
              <span>Registered Users</span>
              <Users size={15} className="shrink-0 text-[#0f5da8] dark:text-[#5eead4]" />
            </span>
            <strong className="font-display mt-1.5 block text-2xl font-extrabold tabular-nums text-[#0f5da8] sm:text-3xl dark:text-[#7dd3fc]">
              {totalUsers}
            </strong>
          </div>
        </div>

        {/* Track Breakdown Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4b6982] dark:text-[#89b4cf]">
          <span className="mr-1 font-bold uppercase tracking-wider">By Track:</span>
          <span className="liquid-glass rounded-full px-3 py-1">
            Exhibition: <strong className="text-[#0f5da8] dark:text-[#5eead4]">{trackSummary.exhibition}</strong>
          </span>
          <span className="liquid-glass rounded-full px-3 py-1">
            Idea-verse 2026: <strong className="text-[#0f5da8] dark:text-[#5eead4]">{trackSummary.hackathon}</strong>
          </span>
          <span className="liquid-glass rounded-full px-3 py-1">
            Robotics: <strong className="text-[#0f5da8] dark:text-[#5eead4]">{trackSummary.robotics}</strong>
          </span>
        </div>

        {/* View Switcher Menu + Search/Filter Toolbar */}
        <div className="liquid-glass space-y-4 rounded-3xl p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 border-b border-[#cfe3f0]/70 pb-4 sm:flex-row sm:items-center dark:border-[#1c4b75]/70">
            {/* View Menu Tabs: Management List vs Show in Excel */}
            <div
              role="tablist"
              aria-label="Admin view mode"
              className="liquid-glass inline-flex w-full rounded-2xl p-1 sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-all sm:flex-initial sm:text-sm ${
                  viewMode === 'list'
                    ? 'btn-primary text-white shadow-xs'
                    : 'text-[#4b6982] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:bg-[#0b3152]/70 dark:hover:text-white'
                }`}
              >
                <LayoutList size={16} />
                Manage Registrations
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'excel'}
                onClick={() => setViewMode('excel')}
                className={`inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-all sm:flex-initial sm:text-sm ${
                  viewMode === 'excel'
                    ? 'bg-[#0e7c4d] text-white shadow-xs dark:bg-[#0d9460]'
                    : 'text-[#4b6982] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:bg-[#0b3152]/70 dark:hover:text-white'
                }`}
              >
                <Table2 size={16} />
                Show in Excel
              </button>
            </div>

            {/* Export & Refresh Action Cluster */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadExcel}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#0e7c4d] px-4 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0a633d]"
              >
                <FileSpreadsheet size={15} />
                Download Excel (.xls)
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="btn-glass inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold"
              >
                <Download size={15} />
                Download CSV
              </button>
              <button
                type="button"
                onClick={loadRegistrations}
                aria-label="Refresh registrations"
                className="btn-glass inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold"
              >
                <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="relative min-w-0">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#4b6982] dark:text-[#89b4cf]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search team, email, leader, code..."
                aria-label="Search registrations"
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-[#cfe3f0] bg-white/85 py-2.5 pr-3.5 pl-9 text-sm font-medium text-[#0f2942] focus:border-[#0e8599] focus:outline-none focus:ring-2 focus:ring-[#0e8599]/25 dark:border-[#1e4a73] dark:bg-[#061c33]/85 dark:text-[#ebf8ff] dark:focus:border-[#38bdf8]"
              />
            </div>

            <GlassSelect
              name="competitionFilter"
              value={competitionFilter}
              onChange={(e) => setCompetitionFilter(e.target.value)}
              placeholder="All competition tracks"
              ariaLabel="Filter by competition track"
              options={[
                { value: 'exhibition', label: 'Project Exhibition & Model Making' },
                { value: 'hackathon', label: 'Idea-verse 2026' },
                { value: 'robotics', label: 'Robotics' },
              ]}
            />

            <GlassSelect
              name="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              placeholder="All statuses"
              ariaLabel="Filter by review status"
              options={[
                { value: 'pending_review', label: 'Pending Review' },
                { value: 'approved', label: 'Approved' },
                { value: 'rejected', label: 'Declined' },
              ]}
            />
          </div>
        </div>

        {/* Error Banner */}
        {loadError && (
          <div
            role="alert"
            className="rounded-2xl border border-[#e7b4ae] bg-[#fdf2f0]/95 px-5 py-4 text-sm font-semibold text-[#9f2d2d] dark:border-[#9e3a33] dark:bg-[#311215]/90 dark:text-[#ffb4ab]"
          >
            {loadError}
          </div>
        )}

        {/* Loading / Empty State */}
        {isLoading && registrations.length === 0 ? (
          <div className="liquid-glass rounded-3xl p-10 text-center text-sm font-semibold text-[#4b6982] dark:text-[#89b4cf]">
            Loading registrations…
          </div>
        ) : registrations.length === 0 ? (
          <div className="liquid-glass rounded-3xl p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              No registrations match your filter
            </p>
            <p className="mt-1 text-sm text-[#4b6982] dark:text-[#89b4cf]">
              Submitted entries from the registration form will appear here for review.
            </p>
          </div>
        ) : viewMode === 'excel' ? (
          /* =================================================================
             SHOW IN EXCEL VIEW — Full Spreadsheet Grid + Download Actions
             ================================================================= */
          <div className="liquid-glass overflow-hidden rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cfe3f0]/80 bg-white/50 px-4 py-3 dark:border-[#1c4b75]/80 dark:bg-[#06223e]/75">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0e7c4d] dark:text-[#6ee7b7]">
                <FileSpreadsheet size={16} />
                <span>
                  Excel Sheet Preview · {registrations.length} row
                  {registrations.length === 1 ? '' : 's'} × {REGISTRATION_TABLE_COLUMNS.length}{' '}
                  columns
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadExcel}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#0e7c4d] px-3.5 text-xs font-bold text-white hover:bg-[#0a633d]"
                >
                  <Download size={14} />
                  Save .xls
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="btn-glass inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold"
                >
                  <Download size={14} />
                  Save .csv
                </button>
              </div>
            </div>

            <div className="max-h-[70vh] overflow-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 z-20">
                  {/* Excel Column Letters Row (A, B, C...) */}
                  <tr className="bg-[#e3eff7] text-center font-mono text-[10px] font-bold text-[#475569] dark:bg-[#092b4c] dark:text-[#89b4cf]">
                    <th className="sticky left-0 z-30 border border-[#cbd5e1] bg-[#e3eff7] px-2.5 py-1 dark:border-[#1c4b75] dark:bg-[#092b4c]">
                      #
                    </th>
                    {REGISTRATION_TABLE_COLUMNS.map((col, idx) => (
                      <th
                        key={`letter-${col.key}`}
                        className="border border-[#cbd5e1] px-2.5 py-1 whitespace-nowrap dark:border-[#1c4b75]"
                      >
                        {getExcelColumnLetter(idx)}
                      </th>
                    ))}
                  </tr>

                  {/* Column Labels Row */}
                  <tr className="bg-[#0f5da8] text-white dark:bg-[#0a3c6b]">
                    <th className="sticky left-0 z-30 border border-[#1d70bf] bg-[#0f5da8] px-3 py-2 font-bold whitespace-nowrap dark:border-[#1b5a94] dark:bg-[#0a3c6b]">
                      Row
                    </th>
                    {REGISTRATION_TABLE_COLUMNS.map((col) => (
                      <th
                        key={col.key}
                        className="border border-[#1d70bf] px-3 py-2 font-bold whitespace-nowrap dark:border-[#1b5a94]"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {registrations.map((reg, rowIndex) => (
                    <tr
                      key={reg.id || reg.registrationCode}
                      className="odd:bg-white/85 even:bg-[#f4fafe]/85 hover:bg-[#e0f2fe]/80 dark:odd:bg-[#051d36]/85 dark:even:bg-[#072442]/85 dark:hover:bg-[#0b3359]"
                    >
                      <td className="sticky left-0 z-10 border border-[#d1e1ee] bg-[#edf5fb] px-3 py-2 text-center font-mono text-[11px] font-bold text-[#475569] dark:border-[#1c4b75] dark:bg-[#082947] dark:text-[#89b4cf]">
                        {rowIndex + 1}
                      </td>
                      {REGISTRATION_TABLE_COLUMNS.map((col) => {
                        const rawValue = col.getValue(reg);
                        const displayValue =
                          rawValue !== undefined && rawValue !== null && rawValue !== ''
                            ? String(rawValue)
                            : '—';

                        return (
                          <td
                            key={`${reg.id}-${col.key}`}
                            className="max-w-[260px] truncate border border-[#d1e1ee] px-3 py-2 text-[#0f2942] dark:border-[#1c4b75] dark:text-[#dff4ff]"
                            title={displayValue}
                          >
                            {col.key === 'email' && reg.email ? (
                              <a
                                href={buildTeamMailtoHref(reg)}
                                className="font-semibold text-[#0f5da8] underline hover:text-[#0e8599] dark:text-[#5eead4]"
                              >
                                {reg.email}
                              </a>
                            ) : col.key === 'demoUrl' && reg.demoUrl ? (
                              <a
                                href={reg.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0f5da8] underline dark:text-[#5eead4]"
                              >
                                {reg.demoUrl}
                              </a>
                            ) : col.key === 'paymentScreenshotUrl' && reg.paymentScreenshotUrl ? (
                              <a
                                href={reg.paymentScreenshotUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#0e8599] underline dark:text-[#5eead4]"
                              >
                                {reg.paymentScreenshotUrl}
                              </a>
                            ) : col.key === 'status' ? (
                              <span
                                className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                                  STATUS_BADGE_STYLES[reg.status] ||
                                  STATUS_BADGE_STYLES.pending_review
                                }`}
                              >
                                {displayValue}
                              </span>
                            ) : (
                              displayValue
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* =================================================================
             REGISTRATION MANAGEMENT LIST — Approve, Decline, Inspect, Email
             ================================================================= */
          <div className="space-y-4">
            {registrations.map((reg) => {
              const isExpanded = expandedIds.has(reg.id);
              const isBusy = updatingId === reg.id;
              const statusLabel = STATUS_LABELS[reg.status] || 'Pending Review';
              const trackLabel =
                COMPETITION_LABELS[reg.competition] || reg.competition;

              return (
                <article
                  key={reg.id || reg.registrationCode}
                  className="liquid-glass liquid-glass-hover rounded-3xl p-5 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    {/* Left Team & Contact Info */}
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg border border-[#cfe3f0] bg-white/80 px-2.5 py-1 font-mono text-xs font-bold text-[#0f5da8] dark:border-[#1e4a73] dark:bg-[#062440]/80 dark:text-[#5eead4]">
                          {reg.registrationCode}
                        </span>
                        <span className="rounded-full border border-[#bce3e6] bg-[#ebf9fa]/90 px-3 py-0.5 text-xs font-bold text-[#0e8599] dark:border-[#1e5c6b] dark:bg-[#0a2f45]/80 dark:text-[#7dd3fc]">
                          {trackLabel}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-xs font-bold ${
                            STATUS_BADGE_STYLES[reg.status] ||
                            STATUS_BADGE_STYLES.pending_review
                          }`}
                        >
                          {statusLabel}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0f2942] sm:text-xl dark:text-[#ebf8ff]">
                          {reg.teamName}
                          {(reg.projectTitle || reg.robotName) && (
                            <span className="ml-2 text-sm font-medium text-[#4b6982] dark:text-[#89b4cf]">
                              — {reg.projectTitle || reg.robotName}
                            </span>
                          )}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm text-[#4b6982] sm:grid-cols-2 lg:grid-cols-3 dark:text-[#89b4cf]">
                        <p>
                          <strong className="text-[#0f2942] dark:text-[#dff4ff]">Leader:</strong>{' '}
                          {reg.fullName}
                        </p>
                        <p className="truncate">
                          <strong className="text-[#0f2942] dark:text-[#dff4ff]">Email:</strong>{' '}
                          <a
                            href={buildTeamMailtoHref(reg)}
                            className="text-[#0f5da8] hover:underline dark:text-[#5eead4]"
                          >
                            {reg.email}
                          </a>
                        </p>
                        <p>
                          <strong className="text-[#0f2942] dark:text-[#dff4ff]">Phone:</strong>{' '}
                          {reg.phone}
                        </p>
                        <p>
                          <strong className="text-[#0f2942] dark:text-[#dff4ff]">Institution:</strong>{' '}
                          {reg.institution} ({reg.educationLevel})
                        </p>
                        <p>
                          <strong className="text-[#0f2942] dark:text-[#dff4ff]">Location:</strong>{' '}
                          {reg.location}
                        </p>
                        <p>
                          <strong className="text-[#0f2942] dark:text-[#dff4ff]">Payment:</strong>{' '}
                          {reg.paymentMethod === 'bank_qr' ? 'Bank QR' : 'Cash / on-site'}
                          {reg.paymentReference ? ` (Ref: ${reg.paymentReference})` : ''}
                          {reg.paymentScreenshotUrl && (
                            <span className="ml-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0e8599] dark:text-[#5eead4]">
                              · <ImageIcon size={12} /> Screenshot attached
                            </span>
                          )}
                        </p>
                      </div>

                      <p className="flex items-center gap-1.5 text-xs text-[#5d7a94] dark:text-[#78a4c2]">
                        <Clock size={13} />
                        Submitted {formatDateTime(reg.createdAt)}
                      </p>
                    </div>

                    {/* Right Action Buttons: Uniform h-10 Pills */}
                    <div className="flex flex-wrap items-center gap-2 lg:max-w-[350px] lg:justify-end">
                      <button
                        type="button"
                        disabled={isBusy || reg.status === 'approved'}
                        onClick={() => handleStatusUpdate(reg, 'approved')}
                        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#0e8599] px-4 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0a6b7c] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <CheckCircle2 size={15} />
                        Approve
                      </button>

                      <button
                        type="button"
                        disabled={isBusy || reg.status === 'rejected'}
                        onClick={() => handleStatusUpdate(reg, 'rejected')}
                        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#b94a3b] px-4 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#99392c] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <XCircle size={15} />
                        Decline
                      </button>

                      {reg.status !== 'pending_review' && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleStatusUpdate(reg, 'pending_review')}
                          className="btn-glass inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold disabled:opacity-45"
                        >
                          <RotateCcw size={14} />
                          Pending
                        </button>
                      )}

                      <a
                        href={buildTeamMailtoHref(reg)}
                        className="btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold text-white"
                      >
                        <Mail size={15} />
                        Send Email
                      </a>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleDetails(reg.id)}
                        className="btn-glass inline-flex h-10 cursor-pointer items-center gap-1 rounded-full px-3.5 text-xs font-bold"
                      >
                        {isExpanded ? (
                          <>
                            Hide details <ChevronUp size={14} />
                          </>
                        ) : (
                          <>
                            Details <ChevronDown size={14} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expandable Track Details Drawer */}
                  {isExpanded && (
                    <div className="mt-4 space-y-2.5 rounded-2xl border border-[#cfe3f0]/80 bg-white/60 p-4 text-sm text-[#2f4d68] dark:border-[#1c4b75]/80 dark:bg-[#051d36]/80 dark:text-[#cbe7f7]">
                      {reg.teamMembers?.length > 0 && (
                        <p>
                          <strong className="text-[#0f2942] dark:text-white">
                            Teammates:
                          </strong>{' '}
                          {reg.teamMembers.join(', ')}
                        </p>
                      )}

                      {reg.competition === 'exhibition' && (
                        <>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">Theme:</strong>{' '}
                            {reg.theme} ·{' '}
                            <strong className="text-[#0f2942] dark:text-white">Area:</strong>{' '}
                            {reg.projectArea}
                          </p>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">
                              Project Summary:
                            </strong>{' '}
                            {reg.projectSummary}
                          </p>
                        </>
                      )}

                      {reg.competition === 'hackathon' && (
                        <>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">
                              Ideathon Theme:
                            </strong>{' '}
                            {reg.preferredTheme}
                          </p>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">
                              Problem Statement:
                            </strong>{' '}
                            {reg.problemStatement}
                          </p>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">
                              Planned Tech Stack:
                            </strong>{' '}
                            {reg.techStack}
                          </p>
                        </>
                      )}

                      {reg.competition === 'robotics' && (
                        <>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">
                              Robotics Theme:
                            </strong>{' '}
                            {reg.roboticsTheme} ·{' '}
                            <strong className="text-[#0f2942] dark:text-white">Category:</strong>{' '}
                            {reg.roboticsCategory}
                          </p>
                          <p>
                            <strong className="text-[#0f2942] dark:text-white">
                              Robot Specifications:
                            </strong>{' '}
                            {reg.robotSummary}
                          </p>
                        </>
                      )}

                      {reg.demoUrl && (
                        <p>
                          <strong className="text-[#0f2942] dark:text-white">Demo Link:</strong>{' '}
                          <a
                            href={reg.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#0f5da8] underline dark:text-[#5eead4]"
                          >
                            {reg.demoUrl} <ExternalLink size={13} />
                          </a>
                        </p>
                      )}

                      {(reg.paymentMethod === 'bank_qr' ||
                        reg.paymentReference ||
                        reg.paymentScreenshotUrl) && (
                        <div className="space-y-2 border-t border-[#cfe3f0]/75 pt-2.5 dark:border-[#1c4b75]/75">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <strong className="text-[#0f2942] dark:text-white">
                              Payment Details:
                            </strong>
                            <span>
                              {reg.paymentMethod === 'bank_qr' ? 'Bank QR' : 'Cash / on-site'}
                            </span>
                            {reg.paymentReference && (
                              <span>
                                · Transaction ID:{' '}
                                <strong className="font-mono text-[#0f2942] dark:text-white">
                                  {reg.paymentReference}
                                </strong>
                              </span>
                            )}
                          </div>

                          {reg.paymentScreenshotUrl ? (
                            <div className="space-y-1.5">
                              <span className="block text-xs font-bold text-[#0f2942] dark:text-white">
                                Payment Screenshot:
                              </span>
                              <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-end">
                                <a
                                  href={reg.paymentScreenshotUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-block overflow-hidden rounded-xl border border-[#cfe3f0] bg-white shadow-xs transition-transform hover:scale-[1.02] dark:border-[#1e4a73] dark:bg-[#041628]"
                                >
                                  <img
                                    src={reg.paymentScreenshotUrl}
                                    alt={`Bank QR payment screenshot for ${reg.teamName}`}
                                    loading="lazy"
                                    className="max-h-56 w-auto max-w-full object-contain"
                                  />
                                </a>
                                <a
                                  href={reg.paymentScreenshotUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-glass inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold"
                                >
                                  Open full screenshot <ExternalLink size={12} />
                                </a>
                              </div>
                            </div>
                          ) : (
                            reg.paymentMethod === 'bank_qr' && (
                              <p className="text-xs text-[#5d7a94] dark:text-[#89b4cf]">
                                Payment screenshot: Not uploaded
                              </p>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
