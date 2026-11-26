"use client";

import Image from "next/image";
import type { Product, Locale } from "@/lib/types";

type Props = {
  product: Product;
  locale: Locale;
};

export function ProductCard({ product, locale }: Props) {
  const name = locale === "ar" ? product.name_ar : product.name_en;
  const description =
    locale === "ar" ? product.description_ar : product.description_en;

  return (
    <article className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[var(--shadow-soft)]">
      {product.image_url ? (
        <div className="relative aspect-[4/3] w-full bg-cream-100">
          <Image
            src={product.image_url}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-[4/3] w-full items-center justify-center bg-cream-100 text-muted text-sm">
          {locale === "ar" ? "لا توجد صورة" : "No image"}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug">{name}</h3>
          {!product.is_available && (
            <span className="shrink-0 rounded-full bg-stone-200 px-2 py-0.5 text-[10px] font-medium text-stone-600">
              {locale === "ar" ? "غير متوفر" : "Unavailable"}
            </span>
          )}
        </div>

        {description && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
            {description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-brand-700">
            {product.price.toFixed(2)} {locale === "ar" ? "ر.س" : "SAR"}
          </span>
        </div>
      </div>
    </article>
  );
}