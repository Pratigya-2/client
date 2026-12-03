/**
 * API client for PRATIGYA 2.0 registration endpoints.
 * Uses relative `/api` paths by default so Vite's dev proxy forwards requests
 * to the Express backend on port 5000 without CORS friction.
 */
const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');

/**
 * Submits a new competition registration to `POST /api/registrations`.
 *
 * @param {object} payload - Validated registration payload.
 * @returns {Promise<object>} Server response containing `registrationCode` and created record.
 */
export async function submitRegistration(payload) {
  const response = await fetch(`${API_BASE}/api/registrations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.error || 'Unable to submit registration. Please verify your entries and try again.'
    );
    error.status = response.status;
    error.field = data?.field;
    error.fieldErrors = data?.fieldErrors;
    throw error;
  }

  return data;
}

/**
 * Fetches existing registrations from `GET /api/registrations`.
 *
 * @param {object} [params] - Optional `{ competition, search, page, limit }` query filters.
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

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || 'Failed to load registrations.');
  }

  return data;
}
