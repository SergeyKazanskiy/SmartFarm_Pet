'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { useEmailValidation } from '../hooks/useEmailValidation';
import { usePasswordValidation } from '../hooks/usePasswordValidation';
import { useAuthStore } from '../../../stores/useAuthStore';
import { useApiStore } from '@/stores/useApiStore';
import { Spinner } from '@/components/widgets/Spinner';
import { EmailInput } from '@/components/ui/inputs/EmailInput';
import { PasswordInput } from '@/components/ui/inputs/PasswordInput';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';

/*
* Компонент для авторизации (Экран Login)
*/

interface Props {
  onCancel: () => void;
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
}

export function LoginForm({ onCancel, onLogin, onForgotPassword }: Props) {
  const t = useTranslations().login;
  const { isLoading, serverError, resetError } = useApiStore();
  const { userEmail, setUserEmail } = useAuthStore();

  // Инициализируем email значением из стора (если оно там уже было)
  const [email, setEmail] = useState(userEmail || '');
  const [password, setPassword] = useState('');

  // Локальные состояния для отображения ошибок валидации
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Получаем ошибки валидации "на лету" на каждый рендер
  const currentEmailError = useEmailValidation(email);
  const currentPasswordError = usePasswordValidation(password);

  // Кнопка доступна, если введены и email, и пароль
  const isFormValid = email.trim().length > 0 && password.trim().length > 0;

  // Сброс ошибок при изменении полей
  useEffect(() => {
    resetError();
    setEmailError(null);
    setPasswordError(null);
  }, [email, password, resetError]);

  // Обработчик восстановления пароля с предварительной очисткой
  const handleForgotPassword = () => {
    setPassword('');
    setPasswordError(null);
    resetError();
    onForgotPassword();
  };

  // Обработчик отправки формы
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    if (currentEmailError) {
      setEmailError(currentEmailError);
    } else if (currentPasswordError) {
      setPasswordError(currentPasswordError);
    } else {
      setUserEmail(email);
      onLogin(email, password);
    }
  };

  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate>   
      <fieldset disabled={isLoading} className="flex flex-col gap-4">

        {/* Поля ввода email и пароля */}
        <EmailInput
          label={t.inputs.email_label}
          placeholder={t.inputs.email_placeholder}
          value={email}
          error={emailError}
          onChange={e => setEmail(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
        <PasswordInput
          label={t.inputs.password_label}
          placeholder={t.inputs.password_placeholder}
          value={password}
          error={passwordError}
          onChange={e => setPassword(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />

        {/* Ссылка "Забыли пароль?" */}
        <div className="flex justify-end w-full">
          <button type="button" className="link text-sm"
            onClick={handleForgotPassword}
            disabled={isLoading}
          >
            {t.buttons.forgot_password || 'Забыли пароль?'}
          </button>
        </div>
      </fieldset>

      {/* Вывод серверной ошибки, если она есть */}
      <output data-status="error" aria-live="polite" className="block text-center ">
        {serverError}
      </output>

      {/* Горизонтальный ряд основных кнопок */}
      <footer className="grid grid-cols-2 gap-4">
        <CrystalButton type="button" gem="emerald" size='sm'
          onClick={onCancel}
          disabled={isLoading}
        >
          {t.buttons.back || 'Отмена'}
        </CrystalButton>
        
        <CrystalButton type="submit" gem="ruby" size='sm'
          disabled={!isFormValid || isLoading}
          data-loading={isLoading}
        >
          {isLoading ? <Spinner /> : t.buttons.next || 'Войти'}
        </CrystalButton>
      </footer>
    </form>
  );
}