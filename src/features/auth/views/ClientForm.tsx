'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { useNameValidation } from '../hooks/useNameValidation';
import { useAuthStore } from '../../../stores/useAuthStore';
import type { UserRole } from '../types';
import { useApiStore } from '@/stores/useApiStore';
import { RadioGroup } from '@/components/ui/inputs/RadioGroup';
import { NameInput } from '@/components/ui/inputs/NameInput';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';

/*
* Компонент для ввода личных данных (Первый шаг регистрации)
*/

interface Props {
  onCancel: () => void;
  goNext: () => void;
}

export function ClientForm({ onCancel, goNext }: Props) {
  const t = useTranslations().ClientSetting;
  const { isLoading, serverError, resetError } = useApiStore(); // Получаем состояние загрузки и ошибки с сервера из глобального стора
  const { userFirstName, userLastName, userRole, setUserFirstName, setUserLastName, setUserRole } = useAuthStore(); // Получаем данные пользователя и методы их обновления из глобального стора
  
  // Инициализируем локальный стейт данными из глобального стора
  const [firstName, setFirstName] = useState(userFirstName); // Инициализируем локальный стейт данными из глобального стора
  const [lastName, setLastName] = useState(userLastName); // Инициализируем локальный стейт данными из глобального стора
  const [role, setRole] = useState<UserRole>((userRole as UserRole) || 'client');

  // Стейты для отображения ошибок валидации после клика "Далее"
  const [firstNameError, setFirstNameError] = useState<string | null>(null);
  const [lastNameError, setLastNameError] = useState<string | null>(null);

  // Получаем ошибки валидации "на лету" на каждый рендер
  const currentFirstNameError = useNameValidation(firstName);
  const currentLastNameError = useNameValidation(lastName);

  // Форма валидна для нажатия, если текстовые поля заполнены
  const isFormValid = firstName.trim().length > 0 && lastName.trim().length > 0;

  // Сброс ошибок при изменении данных
  useEffect(() => {
    resetError();
    setFirstNameError(null);
    setLastNameError(null);
  }, [firstName, lastName, resetError]);

  // Обработчик отправки формы (Клик на "Далее" или Enter)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!isFormValid || isLoading) return;

    // Проверяем валидность полей перед переходом
    if (currentFirstNameError) {
      setFirstNameError(currentFirstNameError);
    } else if (currentLastNameError) {
      setLastNameError(currentLastNameError);
    } else {
      // Сохраняем данные в глобальный стор и переходим дальше
      setUserFirstName(firstName);
      setUserLastName(lastName);
      setUserRole(role);
      goNext();
    }
  };

  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate>   
      <fieldset disabled={isLoading} className="flex flex-col gap-4">

        {/* Поля ввода имени и фамилии */}
        <NameInput
          label={t.inputs.first_name_label}
          placeholder={t.inputs.first_name_placeholder}
          value={firstName}
          error={firstNameError}
          onChange={e => setFirstName(e.target.value)}
        />
        <NameInput
          label={t.inputs.last_name_label}
          placeholder={t.inputs.last_name_placeholder}
          value={lastName}
          error={lastNameError}
          onChange={e => setLastName(e.target.value)}
        />

        {/* Секция выбора роли */}
        <RadioGroup
          label={t.inputs.role_label}
          items={[
            { id: 'client', label: t.inputs.roles.client },
            { id: 'engineer', label: t.inputs.roles.engineer },
            { id: 'employee', label: t.inputs.roles.employee }
          ]}
          selectedValue={role}
          onSelect={value => setRole(value as UserRole)}
        />
      </fieldset>

      {/* Вывод серверных ошибок */}
      <output data-status="error" aria-live="polite">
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
        >
          { t.buttons.next || 'Далее' }
        </CrystalButton>
      </footer>
    </form>
  );
}