
"use client";

import { useState, useMemo } from "react";
import type { MenuData, Locale } from "@/lib/types";
import { CategoryTabs } from "./category-tabs";
import { ProductCard } from "./product-card";
import { SearchBar } from "./search-bar";
import { LanguageToggle } from "./language-toggle";
import { Coffee } from "lucide-react";

type Props = {
  initialData: MenuData;
  table?: {
    table_number: string;
    branch_id: string;
  } | null;
};

export function MenuClient({ initialData, table }: Props) {
  const [locale, setLocale] = useState<Locale>("ar");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const isRtl = locale === "ar";

  const filteredProducts = useMemo(() => {
    let result = initialData.products;

    if (activeCategory) {
      result = result.filter(
        (product) => product.category_id === activeCategory
      );
    }

    if (query.trim()) {
      const searchQuery = query.trim().toLowerCase();

      result = result.filter((product) => {
        const nameAr = product.name_ar?.toLowerCase() ?? "";
        const nameEn = product.name_en?.toLowerCase() ?? "";

        return (
          nameAr.includes(searchQuery) ||
          nameEn.includes(searchQuery)
        );
      });
    }

    return result;
  }, [initialData.products, activeCategory, query]);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-dvh bg-background text-foreground"
    >
      {/* Table Notice */}
      {table && (
        <div className="border-b border-brand-200 bg-brand-50 px-4 py-3 text-center text-sm font-medium text-brand-800">
          {isRtl
            ? `أنت تتصفح من طاولة رقم: ${table.table_number}`
            : `You are browsing from table: ${table.table_number}`}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-cream-50/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Coffee
              className="h-5 w-5 text-brand-700"
              aria-hidden="true"
            />

            <h1 className="text-lg font-semibold">
              {isRtl ? "ليت كافيه" : "Leet Café"}
            </h1>
          </div>

          <LanguageToggle
            locale={locale}
            onChange={setLocale}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {/* Search */}
        <div className="mb-6">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={
              isRtl
                ? "ابحث في المينيو..."
                : "Search menu..."
            }
          />
        </div>

        {/* Categories */}
        <CategoryTabs
          categories={initialData.categories}
          activeId={activeCategory}
          onSelect={setActiveCategory}
          locale={locale}
        />

        {/* Products */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-muted">
              {isRtl
                ? "لا توجد منتجات مطابقة لبحثك."
                : "No products match your search."}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
