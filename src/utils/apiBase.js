/**
 * Shared API URL normalization, Render cold-start friendly fetch wrapper, and
 * Vercel/Render HTTP 405 misconfiguration diagnostics used by auth & registration services.
 */

export const DEFAULT_API_TIMEOUT_MS = 45000;

/**
 * Normalizes `VITE_API_BASE_URL` cleanly:
 * - strips surrounding whitespace and trailing slashes
 * - prepends `https://` when a bare domain like `pratigya-api.onrender.com` is entered
 */
export function normalizeApiBaseUrl(rawValue = '') {
  const trimmed = String(rawValue || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(trimmed)) {
    return `http://${trimmed}`;
  }
  return `https://${trimmed}`;
}

export const API_BASE = normalizeApiBaseUrl(import.meta.env?.VITE_API_BASE_URL);

export async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function fetchWithTimeout(
  url,
  options = {},
  timeoutErrorMsg = 'Unable to reach the server. Check your connection and try again.',
  timeoutMs = DEFAULT_API_TIMEOUT_MS
) {
  const controller = new AbortController();
  const timeoutId =
    typeof window !== 'undefined'
      ? window.setTimeout(() => controller.abort(), timeoutMs)
      : null;

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error(
        'Server took too long to respond (Render free tier may be waking up). Please wait a few seconds and try again.'
      );
    }
    throw new Error(timeoutErrorMsg);
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
  }
}

/**
 * Builds clear, actionable error messages when requests fail — specifically catching
 * HTTP 405 responses caused when Vercel serves static `/index.html` instead of proxying to Render.
 */
export function buildApiHttpError({ response, data, fallbackPrefix = 'Request failed' }) {
  let message = data?.error;

  if (!message && response.status === 405) {
    message = API_BASE
      ? `API endpoint rejected POST/PUT (HTTP 405). Verify VITE_API_BASE_URL (${API_BASE}) points to your Render backend URL, not your Vercel frontend URL, then redeploy Vercel.`
      : 'Frontend VITE_API_BASE_URL is not configured on Vercel (HTTP 405). Add VITE_API_BASE_URL=https://your-backend.onrender.com in Vercel Environment Variables and trigger a fresh Redeploy.';
  }

  if (!message) {
    message = `${fallbackPrefix} (HTTP ${response.status}).`;
  }

  const error = new Error(message);
  error.status = response.status;
  error.field = data?.field;
  error.fieldErrors = data?.fieldErrors;
  return error;
}
