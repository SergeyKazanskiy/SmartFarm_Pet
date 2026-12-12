import type { LoginFields, RegisterFields } from "../stores/formStore";

type Errors<T> = Partial<Record<keyof T, string>>;

// Эти функции validateLogin и validateRegister проверяют поля форм на наличие ошибок и
// возвращают объект с сообщениями об ошибках для каждого поля.
// Они проверяют обязательные поля, формат email, длину пароля и совпадение паролей при регистрации.
// Эти функции используются в хуках useLogin и useRegister для валидации данных перед отправкой на сервер.

export function validateLogin(fields: LoginFields): Errors<LoginFields> {
  const errors: Errors<LoginFields> = {};

  if (!fields.email) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(fields.email)) errors.email = "Invalid email";

  if (!fields.password) errors.password = "Password is required";
  else if (fields.password.length < 6) errors.password = "Minimum 6 characters";

  return errors;
}

export function validateRegister(fields: RegisterFields): Errors<RegisterFields> {
  const errors: Errors<RegisterFields> = {};

  if (!fields.firstName.trim()) errors.firstName = "First name is required";
  if (!fields.lastName.trim()) errors.lastName = "Last name is required";

  if (!fields.email) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(fields.email)) errors.email = "Invalid email";

  if (!fields.password) errors.password = "Password is required";
  else if (fields.password.length < 8) errors.password = "Minimum 8 characters";

  if (!fields.confirmPassword) errors.confirmPassword = "Please confirm password";
  else if (fields.confirmPassword !== fields.password) errors.confirmPassword = "Passwords do not match";

  return errors;
}



export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
