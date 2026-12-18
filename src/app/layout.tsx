import type { Metadata } from "next";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { TooltipProvider } from "@/providers/TooltipProvider";
import { Navbar } from "@/features/navbar";
import { PopupWrapper } from "@/components/overlays/PopupWrapper";
import WeatherBackdrop from "@/components/overlays/WeatherBackdrop";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/*
* Это корневой макет приложения. Он охватывает все страницы и компоненты.
* В него входят провайдеры для темы оформления и всплывающих подсказок, панель навигации,
* а также фоновое изображение, связанное с погодой.
* Кроме того, макет задает глобальные стили и шрифты.
*/

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Умная ферма",
	description: "Моделирование строительных объектов",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
	  <html
		lang="en"
		suppressHydrationWarning
		className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
	  >
		<body className="flex min-h-full flex-col">
		  <ThemeProvider>
		  	<TooltipProvider>
            {/* 1. Добавляем relative на main и переносим Navbar внутрь */}
            <main className="relative flex-1 min-h-0 overflow-y-auto scroll-pt-20">
              {/* 2. Меняем fixed на absolute */}
              <div className="absolute inset-x-0 top-0 z-50">
                <Navbar />
              </div>

              {children}
            </main>

            <PopupWrapper />
          </TooltipProvider>
			{/* <TooltipProvider>
			  <div className="fixed inset-x-0 top-0 z-50">
				<Navbar />
			  </div>
  
			  <main className="flex-1 min-h-0 overflow-y-auto scroll-pt-20">
				{children}
			  </main>
  
			  <PopupWrapper />
			</TooltipProvider> */}
		  </ThemeProvider>
  
		  <WeatherBackdrop />
		</body>
	  </html>
	);
  }