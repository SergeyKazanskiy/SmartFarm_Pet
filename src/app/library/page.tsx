// Страница «Библиотека». Рендерит клиентский виджет Library;
// модалки (конструктор книги, подтверждение удаления) рендерит PopupWrapper
// из RootLayout — здесь его подключать не нужно.

import type { Metadata } from "next";
import { Library } from "@/features/library";


export const metadata: Metadata = {
  title: "Библиотека",
};

export default function LibraryPage() {
    //return <div>test</div>
  return <Library />;
}