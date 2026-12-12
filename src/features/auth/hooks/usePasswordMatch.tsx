import {useMemo} from 'react';
import { useTranslations } from '../hooks/useTranslations';

/*
* Этот хук принимает два пароля и возвращает строку с ошибкой, если они не совпадают, или null, если совпадают.
*/

export const usePasswordMatch = (pass1: string, pass2: string) => {
    const t = useTranslations().validation.password;
  
    return useMemo(() => {
      if (!pass2) return null;
      return pass1 === pass2 ? null : t.mustMatch;
    }, [pass1, pass2, t]);
  };
  