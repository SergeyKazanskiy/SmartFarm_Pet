import { Session } from "@supabase/supabase-js";
import { supabaseRequest, supabase } from "@/app/(main)/utils/supabaseRequest";
import { getT } from '../hooks/useTranslations';

/*
* Этот файл содержит функции для аутентификации с помощью Supabase. Он включает в себя:
* - Инициализацию клиента Supabase
* - Функции для входа, выхода, отправки OTP, проверки OTP, обновления пароля, получения сессии и текущего пользователя
* - Слушатель изменений аутентификации
*/


// --- AUTH FUNCTIONS ---

// Получение переводов для уведомлений
const t = getT().api.auth;

// Регистрация
export async function register(email: string, password: string, callback?: (data: any) => void) {
  return supabaseRequest(() => 
    supabase.auth.signUp({ email, password }), callback, t.register.loading, t.register.success
  );
}

// Вход
export async function login(email: string, password: string, callback?: (data: any) => void) {
  return supabaseRequest(() => 
    supabase.auth.signInWithPassword({ email, password }), callback, t.login.loading, t.login.success
  );
}

// Выход
export async function logout(callback?: () => void) {
  return supabaseRequest(() => 
    supabase.auth.signOut(), callback, t.logout.loading, t.logout.success
  );
}

// Отправка OTP
export async function sendOtp(email: string, callback?: (data: any) => void) {
  return supabaseRequest(() => 
    supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } }), callback, t.otp.loading, t.otp.success
  );
}

// Проверка OTP
export async function verifyOtp(email: string, token: string, callback?: (data: any) => void) {
  return supabaseRequest(() =>
    supabase.auth.verifyOtp({ email, token, type: "email" }), callback, t.verifyEmail.loading, t.verifyEmail.success
  );
}

// Обновление пароля
export async function updatePassword(password: string, callback?: (data: any) => void) {
  return supabaseRequest(() =>
    supabase.auth.updateUser({ password }), callback, t.updatePassword.loading, t.updatePassword.success
  );
}


// --- SESSION HELPERS (без уведомлений) ---

// Получение текущей сессии и пользователя (например, при загрузке страницы для проверки, авторизован ли пользователь)
export async function getSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    return { 
      session: data.session, 
      user: data.session?.user ?? null, 
      error: error?.message ?? null 
    };
  } catch (error) {
    return { session: null, user: null, error: "Failed to get session" };
  }
}

// Текущий пользователь
export async function getCurrentUser() {
  try {
    const { data, error } = await supabase.auth.getUser();
    return { user: data.user, error: error?.message ?? null };
  } catch (error) {
    return { user: null, error: "Failed to get current user" };
  }
}

// Слушатель изменений аутентификации
export function onAuthChange(callback: (event: string, session: Session | null) => void) {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
}