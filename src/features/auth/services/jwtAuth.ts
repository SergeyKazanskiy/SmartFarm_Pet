import type { AuthUser } from "../../../stores/useAuthStore";
import type { LoginFields, RegisterFields } from "../stores/formStore";

/*
* Этот файл содержит функции для аутентификации с помощью JWT. Он экспортирует три функции:
- jwtLogin: принимает поля для входа, выполняет запрос к API для получения токенов и данных пользователя, сохраняет токены в куки и возвращает данные пользователя.
- jwtRegister: принимает поля для регистрации, выполняет запрос к API для создания нового пользователя, получает токены и данные пользователя, сохраняет токены в куки и возвращает данные пользователя.
- jwtLogout: выполняет запрос к API для выхода и удаляет токены из куки.
* Эти функции используются в authRouter для маршрутизации аутентификации в зависимости от роли пользователя.
*/

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// ─── Вспомогательные функции ─────────────────────────────────────────────

// Маппер для приведения данных пользователя к единому виду
const mapToAuthUser = (user: JwtLoginResponse["user"]): AuthUser => ({
  id: user.id,
  email: user.email,
  firstName: user.first_name,
  lastName: user.last_name,
  role: user.role,
  avatarUrl: user.avatar_url,
});

// Универсальная функция для отправки POST-запросов к API. Она принимает путь и тело запроса, отправляет запрос с нужными заголовками и куки.
async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? `Request failed: ${res.status}`);
  }

  return res.json();
}

// Установка токенов в куки с флагами безопасности. Access token живет 1 день, refresh token — 7 дней.
function setTokenCookie(token: string, name: string, days = 7): void {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  // Добавлен флаг Secure; SameSite=Lax обязателен для современных браузеров
  document.cookie = `${name}=${token}; expires=${expires}; path=/; SameSite=Lax; Secure`;
}

// При логауте мы удаляем куки, установив их с истекшим сроком действия
export function clearJwtCookies(): void {
  const base = "; max-age=0; path=/; SameSite=Lax";
  document.cookie = `access_token=${base}`;
  document.cookie = `refresh_token=${base}`;
}

// Универсальный обработчик авторизации
async function handleAuthResponse(data: JwtLoginResponse) {
  setTokenCookie(data.access_token, "access_token", 1);
  setTokenCookie(data.refresh_token, "refresh_token", 7);

  return {
    token: data.access_token,
    user: mapToAuthUser(data.user),
  };
}

// ─── Публичные методы ────────────────────────────────────────────────────────

// При логине мы отправляем email и пароль на бэкенд, который проверяет их и возвращает access token, refresh token и данные пользователя. Затем мы сохраняем токены в куки и возвращаем данные пользователя для сохранения в сторе.
export async function jwtLogin(fields: LoginFields) {
  const data = await apiPost<JwtLoginResponse>("/auth/login", {
    email: fields.email,
    password: fields.password,
  });
  return handleAuthResponse(data);
}

// При регистрации мы отправляем на бэкенд все необходимые поля, включая роль, чтобы он мог создать пользователя с правильными правами доступа и вернуть его данные вместе с токенами.
export async function jwtRegister(fields: RegisterFields) {
  const data = await apiPost<JwtLoginResponse>("/auth/register", {
    email: fields.email,
    password: fields.password,
    first_name: fields.firstName,
    last_name: fields.lastName,
    role: fields.role,
  });
  return handleAuthResponse(data);
}

// При логауте мы отправляем запрос на бэкенд, чтобы он удалил refresh token из базы данных
export async function jwtLogout(): Promise<void> {
  // Вызываем логаут на бэкенде и чистим куки, чтобы удалить access token с клиента.
  await apiPost("/auth/logout", {}).catch(() => {});
  clearJwtCookies();
}

// Тип ответа от JWT-сервера при успешной авторизации или регистрации
interface JwtLoginResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    role: "admin" | "employee";
    avatar_url?: string;
  };
}
