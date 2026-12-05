import { getAuthToken } from './authApi.js';

/**
 * API client for PRATIGYA 2.0 registration endpoints.
 * Automatically attaches Bearer tokens when a user or admin is logged in.
 */
const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');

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

/**
 * Submits a new competition registration to `POST /api/registrations`.
 */
export async function submitRegistration(payload) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/registrations`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      'Unable to reach the registration server. Please check your connection and try again.'
    );
  }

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
  let response;
  try {
    response = await fetch(`${API_BASE}/api/registrations/lookup?${query}`);
  } catch {
    throw new Error('Unable to reach the registration service right now.');
  }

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
  let response;
  try {
    response = await fetch(`${API_BASE}/api/registrations/mine`, {
      headers: getAuthHeaders(),
    });
  } catch {
    throw new Error('Unable to reach the registration server right now.');
  }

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

  let response;
  try {
    response = await fetch(url, {
      headers: getAuthHeaders(),
    });
  } catch {
    throw new Error('Unable to reach the registration service right now.');
  }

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
  let response;
  try {
    response = await fetch(`${API_BASE}/api/registrations/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    });
  } catch {
    throw new Error('Unable to reach the registration server to update status.');
  }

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
