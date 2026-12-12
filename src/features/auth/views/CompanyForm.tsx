'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { useNameValidation } from '../hooks/useNameValidation';
import { useAuthStore } from '../../../stores/useAuthStore';
import { useApiStore } from '@/stores/useApiStore';
import { NameInput } from '@/components/ui/inputs/NameInput';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';

/**
 * Компонент формы информации о компании (Экран CompanySetting).
 * Layout построен на Tailwind, косметические стили берутся из дизайн-системы.
 */

interface Props {
  goBack: () => void;
  goNext: () => void;
}

export function CompanyForm({ goBack, goNext }: Props) {
  const t = useTranslations().CompanySetting;
  const { isLoading, serverError, resetError } = useApiStore();
  
  // Получаем текущие данные пользователя и метод для их обновления из стора
  const { userCompany, userPosition, setUserCompany, setUserPosition } = useAuthStore();

  // Локальный стейт для полей ввода (инициализируем значениями из стора, если они есть)
  const [companyName, setCompanyName] = useState(userCompany);
  const [position, setPosition] = useState(userPosition);

  // Локальный стейт для отображения ошибок валидации
  const [companyNameError, setCompanyNameError] = useState<string | null>(null);
  const [positionError, setPositionError] = useState<string | null>(null);

  // Получаем ошибки валидации "на лету" на каждый рендер
  const currentCompanyNameError = useNameValidation(companyName);
  const currentPositionError = useNameValidation(position);

  // Кнопка доступна, если пользователь заполнил оба поля текстом
  const isFormValid = companyName.trim().length > 0 && position.trim().length > 0;

  // Очистка всех ошибок при изменении любого из полей ввода
  useEffect(() => {
    resetError();
    setCompanyNameError(null);
    setPositionError(null);
  }, [companyName, position, resetError]);

  // Функция очистки формы и ошибок перед возвратом назад
  const handleGoBack = () => {
    resetError();
    setCompanyNameError(null);
    setPositionError(null);
    goBack();
  };

  // Обработчик отправки формы
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    // Проверяем валидность полей перед переходом
    if (currentCompanyNameError) {
      setCompanyNameError(currentCompanyNameError);
    } else if (currentPositionError) {
      setPositionError(currentPositionError);
    } else {
      // Сохраняем данные в глобальный стор и переходим дальше
      setUserCompany(companyName);
      setUserPosition(position);
      goNext();
    }
    goNext();
  };

  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate> 
      <fieldset disabled={isLoading} className="flex flex-col gap-4 border-0 p-0 m-0">
        <NameInput
          label={t.inputs.company_name_label || 'Название компании'}
          placeholder={t.inputs.company_name_placeholder || 'Введите название компании'}
          value={companyName}
          error={companyNameError}
          onChange={e => setCompanyName(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
        
        <NameInput
          label={t.inputs.position_label || 'Занимаемая должность'}
          placeholder={t.inputs.position_placeholder || 'Укажите вашу должность'}
          value={position}
          error={positionError}
          onChange={e => setPosition(e.target.value)}
          style={{color: '#333', borderColor: '#d2691e'}}
        />
      </fieldset>

      {/* Вывод серверных ошибок с поддержкой скринридеров */}
      <output data-status="error" aria-live="polite" className="block text-center">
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