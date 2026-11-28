import { useLanguageStore } from '@/stores/useLanguageStore';
import ru from './ru.json';
import en from './en.json';
import uk from './uk.json';

/*
* Хук для получения переводов на основе текущего выбранного языка.
*/

const translations = { ru, en, uk };

export const useTranslations = () => {
  const { language } = useLanguageStore();
  return translations[language];
};

