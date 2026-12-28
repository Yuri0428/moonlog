export interface User {
  id: string;
  name: string;
  email: string;
}

interface Session {
  token: string;
  user: User;
}

const BASE_URL = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'moonlog_token';
const UNREACHABLE = "Can't reach the server. Please try again.";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const token = tokenStore.get();
  let res: Response;
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(UNREACHABLE, 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new ApiError(data?.message ?? UNREACHABLE, res.status);
  return data as T;
}

export const api = {
  signup: (name: string, email: string, password: string) =>
    request<Session>('/auth/signup', 'POST', { name, email, password }),
  login: (email: string, password: string) =>
    request<Session>('/auth/login', 'POST', { email, password }),
  me: () => request<{ user: User }>('/auth/me'),
};
