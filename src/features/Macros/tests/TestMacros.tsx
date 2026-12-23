"use client";

// Демо-обёртка для проверки фичи «Макросы».

import { Macros } from "../index";

export default function TestMacros() {
  return (
    <div className="h-dvh w-full">
      <Macros
        label="Конструктор макросов"
        className="min-h-0 flex-1 overflow-hidden"
        onRunMacro={() => {}}
      />
    </div>
  );
}