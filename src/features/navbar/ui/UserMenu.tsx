"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons/icon";

/*
  HeaderUserMenu — роль + dropdown (Профиль / Выйти).
  Кнопка визуально — как .app-header-login (только с шевроном).
  Dropdown — вниз, на токенах темы.
*/

interface HeaderUserMenuProps {
  roleLabel: string;
  profileLabel?: string;
  logoutLabel?: string;
  onProfile: () => void;
  onLogout: () => void;
}

export function HeaderUserMenu({
  roleLabel,
  profileLabel = "Профиль",
  logoutLabel = "Выйти",
  onProfile,
  onLogout,
}: HeaderUserMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouse = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouse);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouse);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="app-header-login"
      >
        <span>{roleLabel}</span>
        <Icon name="chevron" size={12} strokeWidth={1.6} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-1 min-w-40 overflow-hidden rounded-md border border-border bg-popover shadow-[var(--elevation-3)]"
        >
          <button
            type="button"
            role="menuitem"
            onClick={pick(onProfile)}
            className="block w-full px-3 py-2 text-left text-sm text-foreground hover:bg-accent/40 focus:bg-accent/40 focus:outline-none"
          >
            {profileLabel}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={pick(onLogout)}
            className="block w-full px-3 py-2 text-left text-sm text-foreground hover:bg-accent/40 focus:bg-accent/40 focus:outline-none"
          >
            {logoutLabel}
          </button>
        </div>
      )}
    </div>
  );
}