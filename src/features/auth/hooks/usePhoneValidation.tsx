import { useMemo } from 'react';
import { useTranslations } from '../hooks/useTranslations';
 

export const usePhoneValidation = (phone: string) => {
  // Добавьте ключ phone в ваш JSON-файл локализации (например: { "invalid": "Некорректный номер телефона" })
  const t = useTranslations().validation.phone;

  return useMemo(() => {
    if (!phone) return null;

    // Регулярное выражение проверяет, что строка состоит только из 10 или 11 цифр
    // 10 цифр — если код страны (+7) не попал в чистую строку (9991234567)
    // 11 цифр — если код страны попал в чистую строку (79991234567)
    const phoneRegex = /^\d{10,11}$/;

    return phoneRegex.test(phone) ? null : t.invalid; 
  }, [phone, t]);
};
