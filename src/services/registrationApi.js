import {
  API_BASE,
  buildApiHttpError,
  fetchWithTimeout,
  parseJsonSafe,
} from '../utils/apiBase.js';
import { getAuthToken } from './authApi.js';

/**
 * API client for PRATIGYA 2.0 registration endpoints.
 * Automatically attaches Bearer tokens when a user or admin is logged in and normalizes
 * Render/Vercel deployment URLs & errors cleanly.
 */
function getAuthHeaders(extra = {}) {
  const token = getAuthToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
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
    throw buildApiHttpError({
      response,
      data,
      fallbackPrefix: 'Unable to submit registration',
    });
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
    throw buildApiHttpError({
      response,
      data,
      fallbackPrefix: 'Screenshot upload failed',
    });
  }

  return data;
}
