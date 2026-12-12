import { createBrowserClient } from "@supabase/ssr";
import type { AuthUser } from "../../../stores/useAuthStore";
import type { LoginFields, RegisterFields } from "../stores/formStore";

/*
* Этот файл содержит функции для аутентификации с помощью Supabase. Он экспортирует три функции:
- supabaseLogin: принимает поля для входа, выполняет вход через Supabase и возвращает данные пользователя.
- supabaseRegister: принимает поля для регистрации, выполняет регистрацию через Supabase и возвращает данные пользователя.
- supabaseLogout: выполняет выход через Supabase.
* Эти функции используются в authRouter для маршрутизации аутентификации в зависимости от роли пользователя.
*/

// Инициализируем клиент один раз вне функций
const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Login
export async function supabaseLogin(fields: LoginFields): Promise<AuthUser> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email:    fields.email,
    password: fields.password,
  });

  if (error || !data.user) throw new Error(error?.message ?? "Login failed");
  const meta = data.user.user_metadata;

  return {
    id:        data.user.id,
    email:     data.user.email!,
    firstName: meta.firstName ?? "",
    lastName:  meta.lastName  ?? "",
    role:      "client",
    avatarUrl: meta.avatarUrl,
  };
}

// Register
export async function supabaseRegister(fields: RegisterFields): Promise<AuthUser> {
  const { data, error } = await supabase.auth.signUp({
    email:    fields.email,
    password: fields.password,
    options: {
      data: {
        firstName: fields.firstName,
        lastName:  fields.lastName,
        role:      "client",
      },
    },
  });

  if (error || !data.user) throw new Error(error?.message ?? "Registration failed");

  // Обратите внимание: если включено подтверждение email, сессия может быть null сразу после регистрации
  return {
    id:        data.user.id,
    email:     data.user.email!,
    firstName: fields.firstName,
    lastName:  fields.lastName,
    role:      "client",
    avatarUrl: data.user.user_metadata.avatarUrl,
  };
}

// Logout
export async function supabaseLogout(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
