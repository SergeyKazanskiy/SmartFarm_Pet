'use client';

import { useState, useEffect } from 'react';
import './styles.css';

/*
  WeldingText — компонент, который отображает текст с эффектом "сварки",
  где буквы появляются постепенно, имитируя процесс сварки.
*/

interface WeldingTextProps {
  instruction: string;
  speed?: number;
}

export const WeldingText = ({ instruction, speed = 36 }: WeldingTextProps) => {
  const [displayedLength, setDisplayedLength] = useState(0);

  useEffect(() => {
    setDisplayedLength(0);
    
    let currentLength = 0;
    const interval = setInterval(() => {
      if (currentLength < instruction.length) {
        currentLength++;
        setDisplayedLength(currentLength);
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [instruction, speed]);

  // Сварочный аппарат активен только во время процесса печати
  const isWeldingActive = displayedLength < instruction.length && displayedLength > 0;

  // Разбиваем исходный текст на слова, сохраняя пробелы между ними
  const words = instruction.split(/(\s+)/);
  let globalCharIndex = 0;

  return (
    <p className="welding-text select-none">
      {words.map((word, wordIndex) => {
        // Если это пробел, рендерим его стандартно
        if (/^\s+$/.test(word)) {
          globalCharIndex += word.length;
          return <span key={`space-${wordIndex}`}>{word}</span>;
        }

        // Если это слово, оборачиваем его в неразрывный контейнер
        return (
          <span key={`word-${wordIndex}`} className="welding-word-block">
            {word.split('').map((char) => {
              globalCharIndex++;
              
              // Проверяем, должна ли эта буква уже появиться на экране
              if (globalCharIndex > displayedLength) return null;

              // Это самая последняя видимая буква на экране?
              const isCurrentSparkTarget = globalCharIndex === displayedLength && isWeldingActive;

              return (
                <span 
                  key={`char-${globalCharIndex}`} 
                  className={`welding-char ${isCurrentSparkTarget ? 'active-spark' : ''}`}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </p>
  );
};
