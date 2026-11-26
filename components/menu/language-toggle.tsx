"use client";

import type { Locale } from "@/lib/types";

type Props = {
  locale: Locale;
  onChange: (locale: Locale) => void;
};

export function LanguageToggle({ locale, onChange }: Props) {
  return (
    <button
      type="button"
      onClick={() => onChange(locale === "ar" ? "en" : "ar")}
      className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-cream-50"
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      {locale === "ar" ? "EN" : "AR"}
    </button>
  );
}