"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { IconButton } from "@/components/icons/icon-button";
import { EmojiButton } from "@/components/ui/buttons/EmojiButton";
import { UserMenu } from "@/components/lists/menu/UserMenu";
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
import { cn } from "@/utils/cn";
import type { IconName } from "@/components/icons/icon-paths";

export default function AppShell({ children }: { children: React.ReactNode }) {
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
				<header className="relative z-0 flex h-14 shrink-0 items-center gap-3 border-b border-border px-3">
					{/* LEFT: тема → язык → название → лого → навигация */}
					<div className="flex items-center gap-1">
						<IconButton label="Тема" name={themeIcon} onClick={toggleTheme} />
						<EmojiButton
							emoji={languageFlag}
							label="Язык"
							onClick={() => openPopup(LanguagePanel, { position: "left" })}
						/>
						<span className="truncate px-2 font-[var(--font-weight-semibold)] text-foreground">
							{t.str("app.title") ?? "Умная ферма"}
						</span>
						<EmojiButton
							emoji={logoEmoji}
							label="Логотип"
							onClick={() => openPopup(LogoPicker, { position: "center" })}
						/>
					</div>

					{/* NAV: статические страницы */}
					<nav className="flex items-center gap-1 text-sm">
						{STATIC_PAGES.map((p) => {
							const active = pathname === p.href;
							return (
								<Link
									key={p.href}
									href={p.href}
									className={cn(
										"rounded px-2 py-1 transition-colors hover:bg-accent/40",
										active ? "text-[var(--color-primary)]" : "text-foreground",
									)}
								>
									{t.str(p.labelKey) ?? p.href}
								</Link>
							);
						})}
					</nav>

					{/* RIGHT: роль/логин + настройки */}
					<div className="ml-auto flex items-center gap-1">
						{isAuthenticated ? (
							<UserMenu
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
							<IconButton
								label="Вход"
								name="logIn"
								onClick={() => openModal(AuthModal, { size: "md" })}
							/>
						)}
						<IconButton
							label="Настройки"
							name="settings"
							onClick={() => openPopup(SettingsPanel, { position: "right" })}
						/>
					</div>
				</header>

				<main className="relative min-h-0 flex-1 overflow-hidden">
					{children}
				</main>
			</OverlayProvider>
		</div>
	);
}