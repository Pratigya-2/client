/**
 * Frontend API & token helpers for participant Sign-Up, User/Admin Login,
 * session hydration (`GET /api/auth/me`), and saving user profile defaults.
 */

const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'pratigya-auth-token';

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || null;
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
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
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, options);
  } catch {
    throw new Error('Unable to reach the authentication server. Please try again.');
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
