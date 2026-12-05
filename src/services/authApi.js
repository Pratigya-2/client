import {
  API_BASE,
  buildApiHttpError,
  fetchWithTimeout,
  parseJsonSafe,
} from '../utils/apiBase.js';

/**
 * Frontend API & prefixed session token (`pratigya_session_token` -> `pratigya_sess_...`)
 * helpers for Sign-Up, User/Admin Login, 3-step Forgot Password reset, and Profile saving.
 */

const TOKEN_STORAGE_KEY = 'pratigya_session_token';
const LEGACY_TOKEN_STORAGE_KEY = 'pratigya-auth-token';

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  try {
    return (
      window.localStorage.getItem(TOKEN_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_TOKEN_STORAGE_KEY) ||
      null
    );
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      window.localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function clearAuthToken() {
  setAuthToken(null);
}

async function requestAuthJson(path, options = {}) {
  const response = await fetchWithTimeout(
    `${API_BASE}${path}`,
    options,
    'Unable to reach the authentication server. Please check your connection or Render backend status.'
  );

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw buildApiHttpError({
      response,
      data,
      fallbackPrefix: 'Authentication failed',
    });
  }
  return data;
}

export function signupAccount(payload) {
  return requestAuthJson('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function loginAccount(payload) {
  return requestAuthJson('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function requestForgotPasswordCode(email, token = getAuthToken()) {
  return requestAuthJson('/api/auth/forgot-password', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ email }),
  });
}

export function verifyResetCode(payload) {
  return requestAuthJson('/api/auth/verify-reset-code', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function submitPasswordReset(payload) {
  return requestAuthJson('/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function fetchCurrentAccount(token = getAuthToken()) {
  return requestAuthJson('/api/auth/me', {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}

export function updateMyProfile(payload, token = getAuthToken()) {
  return requestAuthJson('/api/auth/profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
  });
}

export function changeMyPassword(payload, token = getAuthToken()) {
  return requestAuthJson('/api/auth/change-password', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
  });
}
