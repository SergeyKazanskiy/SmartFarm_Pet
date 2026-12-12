import type { AuthUser, UserRole } from "../../../stores/useAuthStore";
import type { LoginFields, RegisterFields } from "../stores/formStore";

import { supabaseLogin, supabaseRegister, supabaseLogout } from "./supabaseAuth";
import { jwtLogin, jwtRegister, jwtLogout } from "./jwtAuth";

/*
* Этот файл служит маршрутизатором для аутентификации, определяя,
* какой метод (Supabase или JWT) использовать для входа, регистрации и выхода
* в зависимости от роли пользователя.
*/

const IS_MOCK = process.env.NEXT_PUBLIC_AUTH_MOCK === "true";
const isClientRole = (role: UserRole) => role === "client";

// Login
export async function routedLogin(fields: LoginFields): Promise<AuthUser> {
  if (IS_MOCK) {
    const { mockLogin } = await import("./mockAuth");
    return mockLogin(fields);
  }

  try { // Пробуем JWT-сервер первым (он знает все роли)
    const { user } = await jwtLogin(fields);
    return user;
  } catch {
    return supabaseLogin(fields);  // Если не admin/employee — пробуем Supabase (client)
  }
}

// Register
export async function routedRegister(fields: RegisterFields): Promise<AuthUser> {
  if (IS_MOCK) {
    const { mockRegister } = await import("./mockAuth");
    return mockRegister(fields);
  }

  if (isClientRole(fields.role)) {
    return supabaseRegister(fields);
  }
  const { user } = await jwtRegister(fields);
  return user;
}

// Logout
export async function routedLogout(role: UserRole): Promise<void> {
  if (IS_MOCK) {
    const { mockLogout } = await import("./mockAuth");
    return mockLogout();
  }

  if (isClientRole(role)) {
    await supabaseLogout();
  } else {
    await jwtLogout();
  }
}
