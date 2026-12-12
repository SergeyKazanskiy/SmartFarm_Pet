// src/auth/services/mockAuth.ts
// ─────────────────────────────────────────────────────────────────────────────
// Заглушка для авторизации без сервера.
// Заменяет supabaseAuth.ts и jwtAuth.ts на время разработки.
// Включается через NEXT_PUBLIC_AUTH_MOCK=true в .env.local
// ─────────────────────────────────────────────────────────────────────────────

import type { AuthUser, UserRole } from "../../../stores/useAuthStore";
import type { LoginFields, RegisterFields } from "../stores/formStore";

// ─── Хранилище зарегистрированных пользователей (in-memory) ──────────────────

interface MockStoredUser extends AuthUser {
  password: string;
}

const STORAGE_KEY = "mock_auth_users";
const SESSION_KEY = "mock_auth_session";

function loadUsers(): MockStoredUser[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [...DEFAULT_USERS];
  } catch {
    return [...DEFAULT_USERS];
  }
}

function saveUsers(users: MockStoredUser[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function loadSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user: AuthUser | null): void {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else       localStorage.removeItem(SESSION_KEY);
}

// ─── Дефолтные пользователи для быстрого теста ───────────────────────────────

const DEFAULT_USERS: MockStoredUser[] = [
  {
    id: "mock-admin-001", email: "admin@mock.dev", password: "admin123",
    firstName: "Admin", lastName: "User", role: "admin",
  },
  {
    id: "mock-employee-001", email: "employee@mock.dev", password: "employee123",
    firstName: "John", lastName: "Employee", role: "employee",
  },
  {
    id: "mock-client-001", email: "client@mock.dev", password: "client123",
    firstName: "Jane", lastName: "Client", role: "client",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function delay(ms = 600): Promise<void> {
  return new Promise((res) => setTimeout(res, ms));
}

function generateId(): string {
  return `mock-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function toPublicUser(u: MockStoredUser): AuthUser {
  const { password: _, ...pub } = u;
  return pub;
}

function setCookies(user: AuthUser): void {
  const expires = new Date(Date.now() + 7 * 864e5).toUTCString();
  const token   = btoa(JSON.stringify({ id: user.id, role: user.role }));
  document.cookie = `access_token=${token}; expires=${expires}; path=/; SameSite=Lax`;
  document.cookie = `mock_session=1; expires=${expires}; path=/; SameSite=Lax`;
}

function clearCookies(): void {
  document.cookie = "access_token=; max-age=0; path=/";
  document.cookie = "mock_session=; max-age=0; path=/";
}

// ─── Login ────────────────────────────────────────────────────────────────────

export async function mockLogin(fields: LoginFields): Promise<AuthUser> {
  await delay();

  const users = loadUsers();
  const found = users.find(
    (u) => u.email.toLowerCase() === fields.email.toLowerCase()
  );

  if (!found)               throw new Error("No account found with this email.");
  if (found.password !== fields.password) throw new Error("Incorrect password.");

  const user = toPublicUser(found);
  saveSession(user);
  setCookies(user);
  return user;
}

// ─── Register ─────────────────────────────────────────────────────────────────

export async function mockRegister(fields: RegisterFields): Promise<AuthUser> {
  await delay();

  const users = loadUsers();
  const exists = users.some(
    (u) => u.email.toLowerCase() === fields.email.toLowerCase()
  );

  if (exists) throw new Error("An account with this email already exists.");

  const newUser: MockStoredUser = {
    id:        generateId(),
    email:     fields.email,
    password:  fields.password,
    firstName: fields.firstName,
    lastName:  fields.lastName,
    role:      fields.role as UserRole,
  };

  users.push(newUser);
  saveUsers(users);

  const user = toPublicUser(newUser);
  saveSession(user);
  setCookies(user);
  return user;
}

// ─── Logout ───────────────────────────────────────────────────────────────────

export async function mockLogout(): Promise<void> {
  await delay(200);
  saveSession(null);
  clearCookies();
}

// ─── Restore session (вызывается из useInitAuth) ──────────────────────────────

export async function mockGetMe(): Promise<AuthUser | null> {
  await delay(300);
  return loadSession();
}

// ─── Dev helpers — доступны в браузерной консоли ─────────────────────────────

if (typeof window !== "undefined") {
  (window as any).__mockAuth = {
    listUsers: () => loadUsers().map(toPublicUser),
    clearUsers: () => { localStorage.removeItem(STORAGE_KEY); console.log("Users cleared."); },
    clearSession: () => { saveSession(null); clearCookies(); console.log("Session cleared."); },
    resetToDefaults: () => { saveUsers([...DEFAULT_USERS]); console.log("Reset to defaults."); },
  };
}
