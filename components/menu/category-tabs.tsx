"use client";

import type { Category, Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  categories: Category[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
  locale: Locale;
};

export function CategoryTabs({ categories, activeId, onSelect, locale }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={cn(
          "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
          activeId === null
            ? "border-brand-700 bg-brand-700 text-cream-50"
            : "border-border bg-surface text-foreground hover:bg-cream-50"
        )}
      >
        {locale === "ar" ? "الكل" : "All"}
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          className={cn(
            "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            activeId === cat.id
              ? "border-brand-700 bg-brand-700 text-cream-50"
              : "border-border bg-surface text-foreground hover:bg-cream-50"
          )}
        >
          {locale === "ar" ? cat.name_ar : cat.name_en}
        </button>
      ))}
    </div>
  );
}