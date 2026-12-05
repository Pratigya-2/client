import { getAuthToken } from './authApi.js';

/**
 * API client for PRATIGYA 2.0 registration endpoints.
 * Automatically attaches Bearer tokens when a user or admin is logged in and applies
 * `AbortController` timeouts so slow or unstable Wi-Fi connections fail cleanly.
 */
const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 15000;

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function getAuthHeaders(extra = {}) {
  const token = getAuthToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

async function fetchWithTimeout(
  url,
  options = {},
  timeoutErrorMsg,
  timeoutMs = REQUEST_TIMEOUT_MS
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
      throw new Error('Request timed out on slow connection. Please try again.');
    }
    throw new Error(timeoutErrorMsg);
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
  }
}

/**
 * Submits a new competition registration to `POST /api/registrations`.
 */
export async function submitRegistration(payload) {
  const response = await fetchWithTimeout(
    `${API_BASE}/api/registrations`,
    {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    },
    'Unable to reach the registration server. Please check your connection and try again.'
  );

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const fallbackMessage =
      data === null
        ? `Registration service returned an unexpected response (HTTP ${response.status}).`
        : 'Unable to submit registration. Please verify your entries and try again.';

    const error = new Error(data?.error || fallbackMessage);
    error.status = response.status;
    error.field = data?.field;
    error.fieldErrors = data?.fieldErrors;
    throw error;
  }

  return data;
}

/**
 * Public confirmation code status lookup (`GET /api/registrations/lookup?code=...`).
 */
export async function lookupRegistrationCode(code) {
  const query = new URLSearchParams({ code: String(code || '').trim() }).toString();
  const response = await fetchWithTimeout(
    `${API_BASE}/api/registrations/lookup?${query}`,
    {},
    'Unable to reach the registration service right now.'
  );

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new Error(
      data?.error || `No registration found (HTTP ${response.status}).`
    );
  }
  return data;
}

/**
 * Fetches all registrations belonging to the logged-in participant (`GET /api/registrations/mine`).
 */
export async function fetchMyRegistrations() {
  const response = await fetchWithTimeout(
    `${API_BASE}/api/registrations/mine`,
    { headers: getAuthHeaders() },
    'Unable to reach the registration server right now.'
  );

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const error = new Error(
      data?.error || `Unable to load your registrations (HTTP ${response.status}).`
    );
    error.status = response.status;
    throw error;
  }
  return data;
}

/**
 * Admin-only: Fetches all registrations with filters & summaries (`GET /api/registrations`).
 */
export async function fetchRegistrations(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  const url = `${API_BASE}/api/registrations${query ? `?${query}` : ''}`;

  const response = await fetchWithTimeout(
    url,
    { headers: getAuthHeaders() },
    'Unable to reach the registration service right now.'
  );

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const error = new Error(
      data?.error || `Failed to load registrations (HTTP ${response.status}).`
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

/**
 * Admin-only: Updates a registration's review status (`PATCH /api/registrations/:id/status`).
 */
export async function updateRegistrationStatus(id, status) {
  const response = await fetchWithTimeout(
    `${API_BASE}/api/registrations/${id}/status`,
    {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    },
    'Unable to reach the registration server to update status.'
  );

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const error = new Error(
      data?.error || `Unable to update status (HTTP ${response.status}).`
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

/**
 * Uploads an optional Bank QR payment screenshot to ImageKit (`POST /api/registrations/upload-screenshot`).
 */
export async function uploadPaymentScreenshot({ imageDataUrl, fileName, teamName }) {
  const response = await fetchWithTimeout(
    `${API_BASE}/api/registrations/upload-screenshot`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageDataUrl, fileName, teamName }),
    },
    'Unable to reach the upload server. Check your connection and try again.',
    30000
  );

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new Error(
      data?.error || `Screenshot upload failed (HTTP ${response.status}).`
    );
  }

  return data;
}
