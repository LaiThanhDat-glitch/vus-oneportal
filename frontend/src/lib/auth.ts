import { api } from "@/lib/api";
import type {
  ForgotPasswordResponse,
  LoginResponse,
  PortalUser,
  RegisterPayload,
} from "@/types/auth";

const TOKEN_KEY = "vus_token";
const USER_KEY = "vus_user";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): PortalUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as PortalUser;
  } catch {
    window.localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function saveAuthSession(session: LoginResponse): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, session.access_token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(session.user));
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

export async function loginAccount(email: string, password: string): Promise<LoginResponse> {
  const result = await api<LoginResponse>("/auth/login", {
    method: "POST",
    auth: false,
    body: JSON.stringify({ email, password }),
  });
  saveAuthSession(result);
  return result;
}

export async function registerAccount(payload: RegisterPayload): Promise<LoginResponse> {
  const result = await api<LoginResponse>("/auth/register", {
    method: "POST",
    auth: false,
    body: JSON.stringify(payload),
  });
  saveAuthSession(result);
  return result;
}

export async function requestPasswordReset(email: string): Promise<ForgotPasswordResponse> {
  return api<ForgotPasswordResponse>("/auth/forgot-password", {
    method: "POST",
    auth: false,
    body: JSON.stringify({ email }),
  });
}
