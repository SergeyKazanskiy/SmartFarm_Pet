'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { useEmailValidation } from '../hooks/useEmailValidation';
import { usePhoneValidation } from '../hooks/usePhoneValidation';
import { useAuthStore } from '../../../stores/useAuthStore';
import { useApiStore } from '@/stores/useApiStore';
import { EmailInput } from '@/components/ui/inputs/EmailInput';
import { PhoneInput } from '@/components/ui/inputs/PhoneInput';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';

/*
* Компонент для ввода email и телефона (Шаг регистрации)
*/

interface Props {
  goBack: () => void;
  goNext: (email: string) => void;
}

export function EmailPhoneForm({ goBack, goNext }: Props) {
  const t = useTranslations().EmailSetting;
  const { isLoading, serverError, resetError } = useApiStore();
  const { userEmail, userPhone, setUserEmail, setUserPhone } = useAuthStore();
  
  // Инициализируем стейт данными из глобального стора (если пользователь вернулся назад)
  const [email, setEmail] = useState(userEmail);
  const [phone, setPhone] = useState(userPhone);
  
  // Стейты для отображения ошибок после попытки отправки формы
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Получаем актуальные ошибки валидации "на лету" на каждый рендер
  const currentEmailError = useEmailValidation(email); 
  const currentPhoneError = usePhoneValidation(phone);

  // Вычисляем валидность формы
  const isFormValid = email.trim().length > 0 && phone.trim().length > 0 

  // Очистка серверных и локальных ошибок при изменении полей
  useEffect(() => {
    resetError();
    setEmailError(null);
    setPhoneError(null);
  }, [email, phone, resetError]);

  // Полная очистка формы
  const clearForm = () => {
    setEmail('');
    setPhone('');
    setEmailError(null);
    setPhoneError(null);
    resetError();
  };

  // Обработчик кнопки "Назад"
  const handleGoBack = () => {
    clearForm();
    goBack();
  };

  // Обработчик отправки формы (Клик на "Далее" или нажатие Enter)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    if (currentEmailError) {
      setEmailError(currentEmailError);
    } else if (currentPhoneError) {
      setPhoneError(currentPhoneError);
    } else {
      setUserEmail(email);
      setUserPhone(phone);
      goNext(email);
      clearForm();
    }
  };
 
  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={isLoading} className="flex flex-col gap-4">
        <EmailInput
          label={t.input.label}
          placeholder={t.input.placeholder}
          value={email}
          error={emailError}
          onChange={e => setEmail(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
        <PhoneInput
          label={t.phone.label}
          placeholder={t.phone.placeholder}
          value={phone}
          error={phoneError}
          onChange={val => setPhone(val)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
      </fieldset>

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
          { t.buttons.next || 'Далее' }
        </CrystalButton>
      </footer>
    </form>
  );
}