import {useMemo} from 'react';
import { useTranslations } from '../hooks/useTranslations';

/*
* Этот хук принимает пароль и возвращает строку с ошибкой валидации или null, если пароль валиден.
*/

export const usePasswordValidation = (password: string) => {
  const t = useTranslations().validation.password;

  return useMemo(() => {
    if (!password) return null;

    if (password.length < 8) return t.tooShort;

    if (!/\d/.test(password) || !/[a-zA-Zа-яА-ЯёЁ]/.test(password)) {
      return t.lettersAndNumbers;
    }

    if (!/[A-ZА-ЯЁ]/.test(password)) {
      return t.requireUppercase;
    }

    return null;
  }, [password, t]);
};
