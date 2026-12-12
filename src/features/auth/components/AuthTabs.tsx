"use client";

import { type AuthTab } from "../../../stores/useAuthStore";
import { useTranslations } from '../hooks/useTranslations';

/*
* Этот компонент отображает вкладки для переключения между формами входа и регистрации.
* Он использует useAuthStore для получения текущей активной вкладки и функции для её изменения.
* Вкладки реализованы как кнопки с правильными ARIA-атрибутами для обеспечения доступности.
* Класс "auth-tabs__tab--active" добавляется к активной вкладке для стилизации.
*/

interface Props {
  activeTab: AuthTab;
  setTab: (tab: AuthTab) => void;
}

export function AuthTabs({ activeTab, setTab }: Props) {
  const t = useTranslations().tabs;

  const tabs: { id: AuthTab; label: string }[] = [
    { id: "login", label: t.login },
    { id: "register", label: t.register },
  ];

  return (
    <div role="tablist" aria-label="Authentication" className="auth-tabs">
      {tabs.map(({ id, label }) => (
        <button key={id} role="tab" type="button"
          aria-selected={activeTab === id} aria-controls={`panel-${id}`}
          className={`auth-tabs__tab${activeTab === id ? " auth-tabs__tab--active" : ""}`}
          onClick={() => setTab(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
