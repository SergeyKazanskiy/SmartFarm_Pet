import {useMemo} from 'react';
import { useTranslations } from '../hooks/useTranslations';

/*
* Этот хук принимает email и возвращает строку с ошибкой валидации или null, если email валиден.
*/

export const useEmailValidation = (email: string) => {
  const t = useTranslations().validation.email;

  return useMemo(() => {
    if (!email) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) ? null : t.invalid; // Неверный email
  }, [email, t]);
};
  