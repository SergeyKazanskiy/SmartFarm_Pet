"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Icon } from "@/components/icons/icon";
import OverlayProvider from "@/components/overlays/OverlayProvider";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useLogoStore } from "@/stores/useLogoStore";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { useAuthStore } from "@/features/auth/stores/useAuthStore";
import { LANGUAGES } from "@/types/languages";
import { LOGO_ICONS } from "@/types/logo-icons";
import { useTranslations } from "@/hooks/useTranslations";
import LanguagePanel from "@/features/language/LanguagePanel";
import LogoPicker from "@/features/logo/LogoPicker";
import { SettingsPanel } from "@/features/settings";
import AuthModal from "@/features/auth/AuthModal";
import { STATIC_PAGES } from "@/settings/pages";
import { HeaderIconButton } from "./ui/IconButton";
import { HeaderEmojiButton } from "./ui/EmojiButton";
import { HeaderUserMenu } from "./ui/UserMenu";
import type { IconName } from "@/components/icons/icon-paths";
import "./style.css";

/*
  AppShell — глобальная шапка сайта.
  Стили — style.css (только тема). Tailwind — только для layout.
*/

export function AppShell({ children }: { children: React.ReactNode }) {
	const t = useTranslations();
	const pathname = usePathname();
	const router = useRouter();

	// Тема
	const { resolvedTheme, setTheme } = useTheme();
	const themeIcon: IconName = resolvedTheme === "dark" ? "sun" : "moon";
	const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

	// Язык / логотип
	const language = useLanguageStore((s) => s.language);
	const logo = useLogoStore((s) => s.logo);
	const languageFlag = LANGUAGES[language].flag;
	const logoEmoji = LOGO_ICONS[logo];

	// Auth
	const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
	const userRole = useAuthStore((s) => s.userRole);
	const logout = useAuthStore((s) => s.logout);

	// Overlay
	const openPopup = useOverlayStore((s) => s.openPopup);
	const openModal = useOverlayStore((s) => s.openModal);

	const roleLabel = t.str(`roles.${userRole}`) ?? userRole;

	return (
		<div className="relative flex h-dvh flex-col overflow-hidden">
			<OverlayProvider>
				<header className="shrink-0 px-3 pt-3">
					<div className="app-header">
						{/* Логотип: иконка (LogoPicker) + текст (Link) */}
						<div className="app-header-logo">
							<button
								type="button"
								className="app-header-logo-icon"
								aria-label="Выбрать логотип"
								title="Выбрать логотип"
								onClick={() => openPopup(LogoPicker, { position: "center" })}
							>
								<span aria-hidden="true">{logoEmoji}</span>
							</button>
							<Link href="/" className="app-header-logo-text">
								Smart <span className="accent">Farm.</span>
							</Link>
						</div>

						<div className="app-header-divider" aria-hidden="true" />

						{/* Навигация */}
						<nav className="app-header-nav" aria-label="Основная навигация">
							{STATIC_PAGES.map((p) => {
								const active = pathname === p.href;
								return (
									<Link
										key={p.href}
										href={p.href}
										className="app-header-nav-item"
										data-active={active}
										aria-current={active ? "page" : undefined}
									>
										{t.str(p.labelKey) ?? p.href}
									</Link>
								);
							})}
						</nav>

						{/* Правая группа */}
						<div className="app-header-actions">
							{isAuthenticated ? (
								<HeaderUserMenu
									roleLabel={roleLabel}
									profileLabel={t.str("auth.profile") ?? "Профиль"}
									logoutLabel={t.str("auth.logout") ?? "Выйти"}
									onProfile={() => router.push("/profile")}
									onLogout={() => {
										logout();
										router.push("/");
									}}
								/>
							) : (
								<button
									type="button"
									onClick={() => openModal(AuthModal, { size: "md" })}
									className="app-header-login"
								>
									<Icon name="logIn" size={15} strokeWidth={1.6} />
									<span>{t.str("auth.login") ?? "Войти"}</span>
								</button>
							)}

							<div className="app-header-divider" aria-hidden="true" />

							<HeaderIconButton
								name={themeIcon}
								label="Тема"
								onClick={toggleTheme}
							/>
							<HeaderEmojiButton
								emoji={languageFlag}
								label="Язык"
								onClick={() => openPopup(LanguagePanel, { position: "left" })}
							/>
							<HeaderIconButton
								name="settings"
								label="Настройки"
								onClick={() => openPopup(SettingsPanel, { position: "right" })}
							/>
						</div>
					</div>
				</header>

				<main className="relative min-h-0 flex-1 overflow-hidden">
					{children}
				</main>
			</OverlayProvider>
		</div>
	);
}