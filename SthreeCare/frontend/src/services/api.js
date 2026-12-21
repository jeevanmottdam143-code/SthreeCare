const BASE = import.meta.env.VITE_API_URL || '';
const TOKEN_KEY = 'sc_token';

export const tokenStore = {
  get: () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } },
  set: (t) => { try { localStorage.setItem(TOKEN_KEY, t); } catch { /* ignore */ } },
  clear: () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } },
};

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError('NETWORK', 0);
  }
  let data = {};
  try { data = await res.json(); } catch { /* empty */ }
  if (!res.ok) throw new ApiError(data.message || 'Request failed', res.status);
  return data;
}

export const api = {
  register: (b) => request('/auth/register', { method: 'POST', body: b }),
  login: (b) => request('/auth/login', { method: 'POST', body: b }),
  me: () => request('/auth/me'),
  deleteAccount: (password) => request('/auth/account', { method: 'DELETE', body: { password } }),
  periods: () => request('/periods'),
  addPeriod: (b) => request('/periods', { method: 'POST', body: b }),
  updatePeriod: (id, b) => request(`/periods/${id}`, { method: 'PUT', body: b }),
  deletePeriod: (id) => request(`/periods/${id}`, { method: 'DELETE' }),
  settings: () => request('/settings'),
  updateSettings: (b) => request('/settings', { method: 'PUT', body: b }),
  chat: (b) => request('/chat', { method: 'POST', body: b }),
};
