import { useLanguageStore } from '@/stores/useLanguageStore';
import ru from '../locales/ru.json';
import en from '../locales/en.json';
import uk from '../locales/uk.json';

/*
* Хук для получения переводов на основе текущего выбранного языка.
*/

const translations = { ru, en, uk };

// Используйте этот хук в компонентах, чтобы получить доступ к переводам
export const useTranslations = () => {
  const { language } = useLanguageStore();
  return translations[language];
};

// Если вам нужно получить переводы вне React-компонента, используйте эту функцию
export const getT = () => {
  const lang = useLanguageStore.getState().language || 'ru'; 
  return translations[lang];
};