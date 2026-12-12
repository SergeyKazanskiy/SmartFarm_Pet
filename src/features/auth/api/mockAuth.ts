import { Session } from "@supabase/supabase-js";

/**
 * Мок-модуль авторизации для тестирования пользовательского интерфейса (UI).
 * Имитирует поведение оригинального API Supabase с искусственной задержкой.
 */

// Вспомогательная функция для имитации сетевой задержки в 2000 миллисекунд (2 секунды)
const delay = (ms: number = 2000) => new Promise(resolve => setTimeout(resolve, ms));

// --- ИМИТАЦИЯ AUTH FUNCTIONS ---

/**
 * Мок регистрации нового пользователя.
 * Возвращает успешный статус после 2 секунд задержки.
 */
export async function register(email: string, password: string, callback?: (data: any) => void) {
  await delay();
  const mockData = { success: true, user: { id: "mock-user-id", email: email || "test@example.com" } };
  if (callback) callback(mockData);
  return mockData;
}

/**
 * Мок входа пользователя по email и паролю.
 */
export async function login(email: string, password: string, callback?: (data: any) => void) {
  await delay();
  const mockData = { success: true, session: { access_token: "mock-jwt-token" } };
  if (callback) callback(mockData);
  return mockData;
}

/**
 * Мок выхода пользователя из системы.
 */
export async function logout(callback?: () => void) {
  await delay();
  if (callback) callback();
  return { success: true };
}

/**
 * Мок отправки одноразового OTP кода на указанный email.
 */
export async function sendOtp(email: string, callback?: (data: any) => void) {
  await delay();
  const mockData = { success: true };
  if (callback) callback(mockData);
  return mockData;
}

/**
 * Мок проверки введенного OTP токена.
 */
export async function verifyOtp(email: string, token: string, callback?: (data: any) => void) {
  await delay();
  const mockData = { success: true };
  if (callback) callback(mockData);
  return mockData;
}

/**
 * Мок обновления пароля пользователя.
 */
export async function updatePassword(password: string, callback?: (data: any) => void) {
  await delay();
  const mockData = { success: true };
  if (callback) callback(mockData);
  return mockData;
}


// --- ИМИТАЦИЯ SESSION HELPERS (без задержек для мгновенных проверок при инициализации) ---

/**
 * Мок получения текущей активной сессии.
 */
export async function getSession() {
  return { 
    session: null, 
    user: null, 
    error: null 
  };
}

/**
 * Мок получения данных текущего авторизованного пользователя.
 */
export async function getCurrentUser() {
  return { 
    user: null, 
    error: null 
  };
}

/**
 * Мок слушателя изменений состояния авторизации.
 * Просто возвращает пустую функцию отписки.
 */
export function onAuthChange(callback: (event: string, session: Session | null) => void) {
  return {
    data: {
      subscription: {
        unsubscribe: () => {}
      }
    }
  };
}