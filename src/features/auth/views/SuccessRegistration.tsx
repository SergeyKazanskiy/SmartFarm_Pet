'use client';

import { useTranslations } from '../hooks/useTranslations';
import { CheckIcon} from '@/components/widgets/CheckIcon';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';

/**
 * Компонент для відображення успішного завершення процесу зміни email користувача.
 * Він показує іконку успіху, заголовок та опис,
 * а також кнопки для повернення на попередній крок або переходу до наступного.
 */

interface Props {
  goNext: () => void; 
}

export function SuccessRegistration({ goNext }: Props) {
  const t = useTranslations().PasswordSuccess;

  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={goNext} noValidate>

      {/* Иконка успеха */}
      <div className="mt-4 flex justify-center" data-status="primary">
        <CheckIcon className="w-12 h-12" />
      </div>

      {/* Сообщение об успехе */}
      <h5 className="text-center" style={{color: '#333'}}>
        {/* Пароль успішно змшнено */}
        {t.title}
      </h5>

      <p className="secondary small text-center px-6 grow" style={{color: '#333'}}>
        {/* Тепер ви можете использовать новый пароль для входа в систему */}
        {t.summary}
      </p>

      {/* Основная кнопка */}
      <CrystalButton type="submit" gem="sapphire" size='sm'>
        {t.button.next || 'Продолжить'}
      </CrystalButton>
    </form>
  );
}
