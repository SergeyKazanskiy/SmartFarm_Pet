"use client";

import { useEffect } from "react";
import { useAuthStore } from "../../../stores/useAuthStore";

// Вызывай этот хук один раз в корневом layout.tsx
// Читает cookie и восстанавливает сессию при перезагрузке страницы

const IS_MOCK = process.env.NEXT_PUBLIC_AUTH_MOCK === "true";

export function useInitAuth() {
  const { setUser, setInit } = useAuthStore();

  useEffect(() => {
    async function init() {
      try {
        if (IS_MOCK) {
          const { mockGetMe } = await import("../services/mockAuth");
          const user = await mockGetMe();
          if (user) setUser(user);
        } else {
          const res = await fetch("/api/auth/me", { credentials: "include" }); // Проверяем сессию через API-роут Next.js (он читает httpOnly cookie серверно)
          if (res.ok) {
            const user = await res.json();
            setUser(user);
          }
        }
      } catch {
        // Сессии нет — это нормально
        alert("Нет активной сессии. Пожалуйста, войдите в систему.");
      } finally {
        setInit();
      }
    }

    init();
  }, []);
}
