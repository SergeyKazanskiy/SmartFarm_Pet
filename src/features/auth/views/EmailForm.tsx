'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { useEmailValidation } from '../hooks/useEmailValidation';
import { useAuthStore } from '../../../stores/useAuthStore';
import { Spinner } from '@/components/widgets/Spinner';
import { EmailInput } from '@/components/ui/inputs/EmailInput';
import { useApiStore } from '@/stores/useApiStore';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';

/**
 * Компонент для першого кроку процесу восстановления пароля. Тут користувач вводить свій email.
 * Компонент відображає інпут для введення email, а також кнопки для переходу до наступного кроку або повернення на попередній.
 * Він також показує повідомлення про помилки валідації та глобальні повідомлення від сервера, якщо такі є.
 */

interface Props {
  goBack: () => void;
  goNext: (email: string) => void;
}

export function EmailForm({ goBack, goNext }: Props) {
  const t = useTranslations().EmailSetting;
  const { isLoading, serverError, resetError } = useApiStore();
  const { userEmail, setUserEmail } = useAuthStore();
  
  // Инициализируем стейт данными из глобального стора (если пользователь вернулся назад)
  const[email, setEmail] = useState(userEmail);
  const [emailError, setEmailError] = useState<string | null>('');

  // Получаем актуальные ошибки валидации "на лету" на каждый рендер
  const currentEmailError = useEmailValidation(email); 

  // Вычисляем валидность формы
  const isFormValid = email.trim().length > 0 

  // Очистка серверных и локальных ошибок при изменении полей
  useEffect(() => {
    resetError();
    setEmailError(null);
  }, [email, resetError]);

  // Полная очистка формы
  const clearForm = () => {
    setEmail('');
    setEmailError(null);
    resetError();
  }

  // Обработчик кнопки "Назад"
  const handleGoBack = () => {
    clearForm();
    goBack();
  }

  // Обработчик отправки формы (Клик на "Далее" или нажатие Enter)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    if (currentEmailError) {
      setEmailError(currentEmailError);
    } else {
      setUserEmail(email);
      goNext(email);
      clearForm();
    }
  };
 
  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate> 
      <fieldset disabled={isLoading}>
        <EmailInput
          label={t.input.label}
          placeholder={t.input.placeholder}
          value={email}
          error={emailError}
          onChange={e => setEmail(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
      </fieldset>

      <p className="miny text-blue-700 text-center mt-2">
          {t.subtitle}
      </p>

      {/* Элемент для вывода ошибок с поддержкой скринридеров */}
      <output data-status="error" aria-live="polite" className="block text-center grow">
        {serverError}
      </output>

      {/* Горизонтальный ряд кнопок управления шагами */}
      <footer className="grid grid-cols-2 gap-4">
        <CrystalButton type="button" gem="emerald" size='sm'
          onClick={handleGoBack}
          disabled={isLoading}
        >
          {t.buttons.back || 'Отмена'}
        </CrystalButton>
        
        <CrystalButton type="submit" gem="ruby" size='sm'
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? <Spinner /> : t.buttons.next} {/* Оновити пароль */}
        </CrystalButton>
      </footer>
    </form>
  );
}
