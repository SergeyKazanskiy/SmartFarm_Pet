"use client";

import "./styles.css";

/**
 * Картинка, которая плавно меняется при смене темы.
 *
 * Оба изображения всегда в DOM. Видимость управляется CSS-классом
 * html.dark (который выставляет next-themes до первой отрисовки).
 * Смена темы → CSS-правило меняет opacity у "старого" слоя → transition
 * плавно его растворяет → видна "новая" картинка под ним.
 */

interface ThemeImageProps {
  light: string;
  dark: string;
  alt?: string;
  duration?: number; // Длительность плавной смены (мс). По умолчанию 600
  objectFit?: "cover" | "contain" | "fill"; // object-fit для обоих изображений. По умолчанию cover
  className?: string;
}

export default function ThemeImage({ light, dark, alt="Loading", duration = 600, objectFit = "cover", className }: ThemeImageProps) {
  return (
    <div
      className={`theme-image${className ? ` ${className}` : ""}`}
      style={{ ["--theme-image-duration" as string]: `${duration}ms` }}
    >
      <img
        src={light}
        alt={alt}
        className="theme-image-light"
        style={{ objectFit }}
      />
      <img
        src={dark}
        alt={alt}
        className="theme-image-dark"
        style={{ objectFit }}
      />
    </div>
  );
}