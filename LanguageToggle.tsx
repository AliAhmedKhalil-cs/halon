// File: components/i18n/LanguageToggle.tsx
"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button type="button" onClick={toggleLang} className="v4-lang-toggle">
      <strong>{lang === "en" ? "AR" : "EN"}</strong>
      <span>{lang === "en" ? "العربية" : "English"}</span>
    </button>
  );
}
