import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Хук для таймера зворотного відліку.
 * Використовується для блокування кнопки "Надіслати повторно" на 60 секунд.
 */

export function useCooldownTimer(seconds = 60) {
  const [remaining, setRemaining] = useState(0); // кількість секунд, що залишилися до розблокування кнопки
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null); // посилання на поточний інтервал для можливості його очистки

  // Запустити відлік з початкового значення
  const start = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current); // зупиняємо поточний інтервал, якщо він є
    setRemaining(seconds); // встановлюємо залишок до початкового значення

    intervalRef.current = setInterval(() => { // кожну секунду зменшуємо залишок на 1
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!); // зупиняємо інтервал, коли залишок досягає 0
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [seconds]);

  // Примусово скинути таймер
  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current); // зупиняємо поточний інтервал
    setRemaining(0); // скидаємо залишок до 0, щоб розблокувати кнопку
  }, []);

  // Очистити інтервал при розмонтуванні компонента
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    remaining, // кількість секунд, що залишилися до розблокування кнопки
    isActive: remaining > 0, // true — таймер іще йде, кнопка Resend заблокована
    start, // функція для запуску таймера
    reset, // функція для скидання таймера
  };
}
