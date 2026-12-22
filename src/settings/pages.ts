// src/settings/pages.ts
//
// Реестр статических страниц для навигации в шапке AppShell.
// Сам роутинг — файловый (app/<slug>/page.tsx), здесь только UI-состав.

export interface StaticPage {
	href: string;
	labelKey: string; // ключ в словаре (ru/en/uk)
}

export const STATIC_PAGES: StaticPage[] = [
	{ href: "/",         labelKey: "pages.home" },
	{ href: "/about",    labelKey: "pages.about" },
	{ href: "/services", labelKey: "pages.services" },
	{ href: "/contacts", labelKey: "pages.contacts" },
	{ href: "/library", labelKey: "pages.library" },
];