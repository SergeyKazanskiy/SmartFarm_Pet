import { useAuthStore } from "../../../stores/useAuthStore";
import { useFormStore } from "../stores/formStore";
import { routedLogin, routedRegister } from "../services/authRouter";
import { validateLogin, validateRegister, hasErrors } from "./validation";

/*
* Эти хуки encapsulate логику аутентификации и регистрации, взаимодействуя с формами и стором авторизации.
*/

// Этот хук отвечает за вход пользователя. Он использует поля и ошибки из useFormStore, а также функции для их обновления.
// При отправке формы он валидирует данные, устанавливает ошибки, если они есть,
// и если данных нет — вызывает функцию routedLogin для входа. Если вход успешен,
// он сохраняет данные пользователя в useAuthStore, сбрасывает форму и закрывает модальное окно.
// Если возникает ошибка, она отображается в виде ошибки на поле password.
export function useLogin() {
  const { loginFields, loginErrors, loginLoading,
          setLoginErrors, setLoginLoading, resetLogin } = useFormStore();
  const { setUser, closeModal } = useAuthStore();

  async function submit() {
    const errors = validateLogin(loginFields);
    setLoginErrors(errors);
    if (hasErrors(errors)) return;

    setLoginLoading(true);
    try {
      const user = await routedLogin(loginFields);
      setUser(user);
      resetLogin();
      closeModal();
    } catch (e) {
      setLoginErrors({ password: (e as Error).message });
    } finally {
      setLoginLoading(false);
    }
  }

  return { loginFields, loginErrors, loginLoading, submit };
}

// Этот хук отвечает за регистрацию нового пользователя.
// Он использует поля и ошибки из useFormStore, а также функции для их обновления.
// При отправке формы он валидирует данные, устанавливает ошибки, если они есть, и если данных нет — вызывает функцию routedRegister для регистрации.
// Если регистрация успешна, он сохраняет данные пользователя в useAuthStore, сбрасывает форму и закрывает модальное окно.
// Если возникает ошибка, она отображается в виде ошибки на поле email.
export function useRegister() {
  const { registerFields, registerErrors, registerLoading,
          setRegisterErrors, setRegisterLoading, resetRegister } = useFormStore();
  const { setUser, closeModal } = useAuthStore();

  async function submit() {
    const errors = validateRegister(registerFields);
    setRegisterErrors(errors);
    if (hasErrors(errors)) return;

    setRegisterLoading(true);
    try {
      const user = await routedRegister(registerFields);
      setUser(user);
      resetRegister();
      closeModal();
    } catch (e) {
      setRegisterErrors({ email: (e as Error).message });
    } finally {
      setRegisterLoading(false);
    }
  }

  return { registerFields, registerErrors, registerLoading, submit };
}

// Этот хук отвечает за выход из системы.
// Он динамически импортирует функцию routedLogout из authRouter,
// чтобы не загружать её вместе с остальными сервисами, и вызывает её с ролью текущего пользователя.
// После успешного выхода он очищает данные пользователя из стора.
export function useLogout() {
  const { user, logout } = useAuthStore();
  // Импортируем динамически, чтобы не тянуть оба сервиса всегда
  async function submit() {
    if (!user) return;
    const { routedLogout } = await import("../services/authRouter");
    await routedLogout(user.role).catch(console.error);
    logout();
  }
  return { submit };
}
