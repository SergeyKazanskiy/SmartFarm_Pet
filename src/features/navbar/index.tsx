"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

import { useLanguageStore } from "@/stores/useLanguageStore";
import { useLogoStore } from "@/stores/useLogoStore";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { useWeatherStore } from "@/stores/useWeatherStore";

import { LANGUAGES } from "@/types/languages";
import { LOGO_ICONS } from "@/types/logo-icons";
import { STATIC_PAGES } from "@/settings/pages";

import { useTranslations } from "@/hooks/useTranslations";

import LanguagePanel from "@/features/language/LanguagePanel";
import LogoPicker from "@/features/logo/LogoPicker";
import { SettingsPanel } from "@/features/settings";
import AuthModal from "@/features/auth";

import { HeaderIconButton } from "./ui/IconButton";
import { HeaderEmojiButton } from "./ui/EmojiButton";
import { HeaderUserMenu } from "./ui/UserMenu";

import { Icon } from "@/components/icons/icon";
import type { IconName } from "@/components/icons/icon-paths";
import "./style.css";

/*
Navbar — шапка приложения, содержит:
- Логотип (кнопка выбора логотипа + текст)
- Навигацию по статическим страницам
- Действия: кнопка входа/меню пользователя, кнопка темы, кнопка выбора языка, кнопка настроек
*/

export function Navbar() {
	const t = useTranslations();
	const pathname = usePathname();
	const router = useRouter();

	// Переключение темы и времени суток
	const setTimeOfDay = useWeatherStore((s) => s.setTimeOfDay);
	const { resolvedTheme, setTheme } = useTheme(); // ⚠️ next-themes: на сервере resolvedTheme = undefined,
	const [mounted, setMounted] = useState(false); // на клиенте после гидрации — реальное значение. До монтирования
	useEffect(() => setMounted(true), []); // рендерим детерминированный дефолт, совпадающий с серверным.

	const isDark = mounted && resolvedTheme === "dark";
	const themeIcon: IconName = isDark ? "sun" : "moon";

	const toggleTheme = () => {
		// Клик возможен только после mount (кнопка в DOM, React её уже показал), но подстрахуемся: без mounted setTheme всё равно отработает корректно.
		const next = resolvedTheme === "dark" ? "light" : "dark";
		setTheme(next);
		setTimeOfDay(next === "dark" ? "night" : "day");
	};

	// Переключение языка и логотипа
	const language = useLanguageStore((s) => s.language);
	const logo = useLogoStore((s) => s.logo);
	const languageFlag = LANGUAGES[language].flag;
	const logoEmoji = LOGO_ICONS[logo];

	// Аутентификация пользователя
	const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
	const userRole = useAuthStore((s) => s.userRole);
	const logout = useAuthStore((s) => s.logout);

	// Открытие всплывающих окон и модальных окон
	const openPopup = useOverlayStore((s) => s.openPopup);
	const openModal = useOverlayStore((s) => s.openModal);
	const togglePopup = useOverlayStore((s) => s.togglePopup);

	// Получение локализованной строки роли пользователя
	const roleLabel = t.str(`roles.${userRole}`) ?? userRole;

	return (
		<header className="relative z-30 shrink-0 px-2 pt-2">
			<div className="app-header">
				<div className="app-header-logo">

					{/* Логотип */}
					<button type="button" aria-label="Выбрать логотип"
						className="app-header-logo-icon"
						onClick={() => openPopup(LogoPicker, { position: "left" })}
					>
						<span aria-hidden="true">{logoEmoji}</span>
					</button>

					{/* Название сайта */}
					<Link href="/" className="app-header-logo-text">
						{t.str("pages.Smart")} <span className="accent">{t.str("pages.Farm")}</span>
					</Link>
				</div>

				<div className="app-header-divider" aria-hidden="true" />

				{/* Навигация по статическим страницам */}
				{/* Навигация по статическим страницам */}
				<nav className="app-header-nav" aria-label="Основная навигация">
					{STATIC_PAGES.map((p) => {
						const active = mounted && pathname === p.href;   // ← добавили mounted &&
						return (
						<Link
							key={p.href}
							href={p.href}
							className="app-header-nav-item"
							data-active={active}
							aria-current={active ? "page" : undefined}
							suppressHydrationWarning                       // ← опционально, как страховка
						>
							{t.str(p.labelKey) ?? p.href}
						</Link>
						);
					})}
				</nav>

				<div className="app-header-actions">

					{/* Кнопка входа или меню пользователя */}
					{isAuthenticated === false ? (
						<HeaderUserMenu
							roleLabel={roleLabel}
							profileLabel={t.str("auth.profile") ?? "Профиль"}
							logoutLabel={t.str("auth.logout") ?? "Выйти"}
							onProfile={() => router.push("/client")}
							onLogout={() => {logout(); router.push("/"); }}
						/>
					) : (
						<button type="button" className="app-header-login"
							onClick={() => openModal(AuthModal, { size: "sm" })}
						>
							<Icon name="logIn" size={15} strokeWidth={1.6} />
							<span>{t.str("auth.login") ?? "Войти"}</span>
						</button>
					)}

					<div className="app-header-divider" aria-hidden="true" />

					{/* Кнопки действий: тема, язык, настройки */}	
					<HeaderIconButton name={themeIcon} label="Тема"
						onClick={toggleTheme}
					/>
					<HeaderEmojiButton emoji={languageFlag} label="Язык"
						onClick={() => openPopup(LanguagePanel, { position: "right" })}
					/>
					<HeaderIconButton	name="settings" label="Настройки"
						onClick={() => togglePopup(SettingsPanel, { position: "right" })}
					/>
				</div>
			</div>
		</header>
	);
}