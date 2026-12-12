'use client';

import React, { useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react';
import { CodeInput } from './CodeInput';

/**
 * Компонент введення OTP коду.
 * Особливості:
 *  - автофокус на першому полі при монтуванні
 *  - автоматичний перехід до наступного поля після введення цифри
 *  - повернення до попереднього поля при Backspace
 *  - навігація стрілками ліворуч/праворуч
 *  - підтвердження через Enter (якщо всі поля заповнені)
 *  - вставка з буфера обміну заповнює всі 6 полів одразу
 */

interface OtpInputProps {
  length?: number; // кількість полів для введення (за замовчуванням 6)
  value: string[]; // масив поточних значень для кожного поля
  onChange: (value: string[]) => void;
  onComplete?: () => void;
  disabled?: boolean; // чи вимкнено інпут
  hasError?: boolean; // чи є помилка (для відображення червоного бордера та анімації)
}

export function OtpInput({ length = 6, value, onChange, onComplete, disabled = false, hasError = false }: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Автофокус на першому полі при монтуванні компонента
  useEffect(() => {
    setTimeout(() => {
      inputsRef.current[0]?.focus();
    }, 100);
  }, []);

  // Функція для фокусування на конкретному полі за індексом
  const focusInput = (index: number) => {
    const clamped = Math.max(0, Math.min(length - 1, index));
    inputsRef.current[clamped]?.focus();
  };

  // Обробник зміни для кожного поля
  const handleChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1); // дозволяємо тільки одну цифру
    const newVal = [...value]; // створюємо новий масив на основі поточного значення
    newVal[index] = digit;
    onChange(newVal);

    // Переходимо до наступного поля після введення цифри
    if (digit && index < length - 1) {
      focusInput(index + 1);
    }

    // Якщо заповнено останнє поле — перевіряємо чи всі поля заповнені та тригеримо onComplete
    if (digit && index === length - 1 && newVal.every((d) => d !== '')) {
      onComplete?.();
    }
  };

  // Обробник клавіш для навігації та видалення
  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') { // Видалення поточного поля або перехід до попереднього
      e.preventDefault();
      const newVal = [...value];
      if (newVal[index]) {
        newVal[index] = ''; // Очищаємо поточне поле
        onChange(newVal);
      } else if (index > 0) {
        newVal[index - 1] = ''; // Переходимо до попереднього поля та очищаємо його
        onChange(newVal);
        focusInput(index - 1);
      }
    } else if (e.key === 'ArrowLeft') { // Навігація вліво
      e.preventDefault();
      focusInput(index - 1);
    } else if (e.key === 'ArrowRight') { // Навігація вправо
      e.preventDefault();
      focusInput(index + 1);
    } else if (e.key === 'Enter') { // Enter підтверджує тільки якщо всі поля заповнені
      if (value.every((d) => d !== '')) onComplete?.();
    }
  };

  // Вставка з буфера: заповнюємо всі поля одразу
  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;

    const newVal = Array(length).fill('');
    pasted.split('').forEach((char, i) => { // заповнюємо новий масив символами из буфера
      newVal[i] = char;
    });
    onChange(newVal);

    const nextFocus = Math.min(pasted.length, length - 1);
    focusInput(nextFocus);
    if (pasted.length === length) onComplete?.(); // якщо вставлено заповнено, триггерим onComplete
  };

  const handleFocus = (index: number, e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();

    if (hasError) {
      onChange(Array(length).fill(''));
    }
  };

  return (
    <div className="flex gap-1 justify-center" role="group" aria-label="Введення OTP коду">
      {Array.from({ length }).map((_, i) => (
          <React.Fragment key={i}>
          {i === 3 && <div className="w-1" />}
        <CodeInput
          key={i}
          ref={(el) => { inputsRef.current[i] = el; }}
          value={value[i] || ''}
          status={hasError ? 'error' : 'idle'}
          disabled={disabled}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => handleFocus(i, e)}
          aria-label={`Цифра ${i + 1}`}
        />
        </React.Fragment>
      ))}
    </div>
  );
}