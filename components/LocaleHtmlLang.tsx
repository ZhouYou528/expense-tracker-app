"use client";

import { useEffect } from "react";
import { useLocale } from "@/contexts/LocaleContext";

export function LocaleHtmlLang() {
  const { locale } = useLocale();
  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);
  return null;
}
