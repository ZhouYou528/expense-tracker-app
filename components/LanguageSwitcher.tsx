"use client";

import { useLocale } from "@/contexts/LocaleContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="inline-flex rounded-lg border border-gray-300 bg-gray-50 p-0.5 dark:border-gray-600 dark:bg-gray-800">
      <button
        type="button"
        onClick={() => setLocale("zh")}
        className={`rounded-md px-2.5 py-1 text-sm font-medium transition-colors ${
          locale === "zh"
            ? "bg-white text-gray-900 shadow dark:bg-gray-700 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        }`}
        aria-pressed={locale === "zh"}
        aria-label="中文"
      >
        中
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-md px-2.5 py-1 text-sm font-medium transition-colors ${
          locale === "en"
            ? "bg-white text-gray-900 shadow dark:bg-gray-700 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        }`}
        aria-pressed={locale === "en"}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
