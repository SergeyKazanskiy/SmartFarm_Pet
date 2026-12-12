'use client';

import { useEffect, FormEvent, useState } from 'react';
import { useCooldownTimer } from '../hooks/useCooldownTimer';
import { OtpInput } from '../components/OtpInput';
import { useAuthStore } from '@/stores/useAuthStore';
import { useApiStore } from '@/stores/useApiStore';
import { useTranslations } from '../hooks/useTranslations';
import { CrystalButton } from '@/components/ui/buttons/CrystalButton';
import { Spinner } from '@/components/widgets/Spinner';

/**
 * Компонент верификации email (Ввод 6-значного OTP кода).
 * Компонент полностью презентационный: берет статус загрузки и ошибки из useApiStore.
 */

const OTP_RESEND_COOLDOWN_SECONDS = 60;

interface Props {
  goBack: () => void;
  goNext: (code: string) => void; 
  onResendCode: () => void; 
}

export function EmailVerifyForm({ goBack, goNext, onResendCode }: Props) {
  const t = useTranslations().verify_email;
  
  const { isLoading, serverError, resetError } = useApiStore();
  const { userEmail } = useAuthStore();

  //const [lastSentAt, setLastSentAt] = useState<number>(0); // ???
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  
  const { remaining, isActive, start } = useCooldownTimer(OTP_RESEND_COOLDOWN_SECONDS);
  const resendText = t.resend.cooldown + `${remaining < 10 ? `0${remaining}` : remaining}`;
 
  // Кнопка "Далее" активна, если пользователь ввел все 6 цифр
  const isCodeComplete = code.length === 6 && code.every((d) => d !== '');

  // Запускает таймер автоматически при первом рендере экрана верификации
  useEffect(() => {
    start();
  }, []);

  // Очищаем ошибки сервера при любом изменении кода
  useEffect(() => {
    resetError();
  }, [code, resetError]);

  // Сбрасываем кулдаун-таймер при размонтировании или возврате
  const handleGoBack = () => {
    resetError();
    setCode(['', '', '', '', '', '']);
    goBack();
  };

  // Обработчик отправки формы (Клик на "Далее" или Enter)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isCodeComplete || isLoading) return;

    goNext(code.join(''));
  };

  // Обработчик повторного запроса кода
  const handleResend = () => {
    if (isLoading) return;
    onResendCode(); // Вызываем родительский метод отправки OTP
    start(); // Запускаем локальный таймер кулдауна
  };

  return (
    <form className="flex flex-col gap-4 h-full" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={isLoading} className="flex flex-col items-center w-full">
        
        {/* Сообщение */}
        <p className="miny text-gray-900 text-center">
          {t.codeSentTo}{' '}
          <span className="font-bold">{userEmail || '...'}</span>
        </p>
        <p className="miny text-blue-700 text-center -mt-2">
          {t.enterBelow}
        </p>

        {/* 6 инпктов */}
        <div className="w-full flex justify-center">
          <OtpInput
            value={code}
            hasError={!!serverError} // Если сервер вернул ошибку, красим инпуты в красный
            disabled={isLoading}
            onChange={setCode}
          />
        </div>

        <p className="miny text-gray-700 text-center mt-1">
          {t.codeValid}
        </p>

        {/* Повторная отправка кода */}
        <div className="flex items-center justify-center min-h-[16px]">
          {isActive ? (
            <p className="miny inline-block text-gray-900">{resendText}</p>
          ) : (
            <div className="flex gap-1">
              <p className="miny text-gray-900">{t.resend.prompt}</p> {/* Отправить еще раз */}
              <button type="button" className="link underline tiny"
                onClick={handleResend}
                disabled={isLoading}
              >
                {t.resend.button}
              </button>
            </div>
          )}
        </div>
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
          {t.next.back || 'Отмена'}
        </CrystalButton>

        <CrystalButton type="submit" gem="ruby" size='sm'
          disabled={!isCodeComplete || isLoading}
          data-loading={isLoading}
          >
            {isLoading ? <Spinner /> : t.next.next || 'Войти'}
        </CrystalButton>
      </footer>
    </form>
  );
}