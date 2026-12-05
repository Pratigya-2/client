/**
 * Frontend API & prefixed session token (`pratigya_session_token` -> `pratigya_sess_...`)
 * helpers for Sign-Up, User/Admin Login, 3-step Forgot Password reset, and Profile saving.
 */

const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'pratigya_session_token';
const LEGACY_TOKEN_STORAGE_KEY = 'pratigya-auth-token';
const AUTH_TIMEOUT_MS = 15000;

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

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function requestAuthJson(path, options = {}) {
  const controller = new AbortController();
  const timeoutId =
    typeof window !== 'undefined'
      ? window.setTimeout(() => controller.abort(), AUTH_TIMEOUT_MS)
      : null;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: controller.signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out on slow connection. Please try again.');
    }
    throw new Error('Unable to reach the authentication server. Please check your connection.');
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
  }

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const error = new Error(
      data?.error || `Authentication failed (HTTP ${response.status}).`
    );
    error.status = response.status;
    error.field = data?.field;
    error.fieldErrors = data?.fieldErrors;
    throw error;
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
