'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { usePasswordValidation } from '../hooks/usePasswordValidation';
import { usePasswordMatch } from '../hooks/usePasswordMatch';
import { useApiStore } from '@/stores/useApiStore';
import { PasswordInput } from '@/components/ui/inputs/PasswordInput';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';
import { Spinner } from '@/components/widgets/Spinner';

/**
 * Компонент формы установки/смены пароля (Экран PasswordSetting).
 * Layout собран на Tailwind, визуальное оформление берется из дизайн-системы.
 */

interface Props {
  goBack: () => void;
  goNext: (password: string) => void; 
}

export function PasswordForm({ goBack, goNext }: Props) {
  const t = useTranslations().PasswordSettings;
  const { isLoading, serverError, resetError } = useApiStore();

  // Локальный стейт для полей нового пароля и его подтверждения
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Локальный стейт для отображения ошибок валидации под конкретными инпутами
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  // Валидация самого пароля "на лету" на соответствие правилам безопасности (длина, символы)
  const currentPasswordError = usePasswordValidation(password);
  const matchError = usePasswordMatch(password, confirmPassword);

  // Форма считается заполненной, если в оба поля введен текст
  const isFormValid = password.trim().length > 0 && confirmPassword.trim().length > 0;

  // Сброс всех типов ошибок (локальных и серверных) при изменении любого из полей
  useEffect(() => {
    resetError();
    setPasswordError(null);
    setConfirmPasswordError(null);
  }, [password, confirmPassword, resetError]);

  // Обработчик кнопки возврата назад с предварительной очисткой
  const handleGoBack = () => {
    resetError();
    setPassword('');
    setConfirmPassword('');
    setPasswordError(null);
    setConfirmPasswordError(null);
    goBack();
  };

  // Обработчик отправки формы
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    // 1. Проверяем словарную валидность первого пароля
    if (currentPasswordError) {
      setPasswordError(currentPasswordError);
      return;
    }

    // 2. Проверяем, совпадают ли пароли между собой перед отправкой к API
    if (matchError) {
      setConfirmPasswordError(matchError);
      return;
    }

    goNext(password);
  };

  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={isLoading} className="flex flex-col gap-4">
        <PasswordInput
          label={t.inputs.password_label || 'Новый пароль'}
          placeholder={t.inputs.password_placeholder || 'Введите новый пароль'}
          value={password}
          error={passwordError}
          onChange={e => setPassword(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
        
        <PasswordInput
          label={t.inputs.confirmation_label || 'Подтверждение пароля'}
          placeholder={t.inputs.confirmation_placeholder || 'Повторите пароль'}
          value={confirmPassword}
          error={confirmPasswordError}
          onChange={e => setConfirmPassword(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
      </fieldset>

      {/* Вывод серверных ошибок с поддержкой скринридеров */}
      <output data-status="error" aria-live="polite" className="block text-center grow">
        {serverError}
      </output>

      {/* Горизонтальный ряд основных кнопок */}
      <footer className="grid grid-cols-2 gap-4">
        <CrystalButton type="button" gem="emerald" size='sm'
          onClick={handleGoBack}
        >
          {t.buttons.back || 'Назад'}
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