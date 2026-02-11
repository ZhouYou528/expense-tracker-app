import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LocaleHtmlLang } from "@/components/LocaleHtmlLang";
import { Providers } from "@/components/Providers";
import { HeaderAuth } from "@/components/HeaderAuth";

export const metadata: Metadata = {
  title: "Expense Tracker",
  description: "Track expenses and assets",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-gray-900 dark:text-gray-100">
        <Providers>
          <LocaleProvider>
            <LocaleHtmlLang />
            <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
              <span className="text-lg font-semibold">Expense Tracker</span>
              <div className="flex items-center gap-3">
                <HeaderAuth />
                <LanguageSwitcher />
              </div>
            </header>
            <main>{children}</main>
          </LocaleProvider>
        </Providers>
      </body>
    </html>
  );
}
