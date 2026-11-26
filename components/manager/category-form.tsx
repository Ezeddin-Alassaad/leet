"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { createCategory, updateCategory } from "@/app/manager/dashboard/categories/actions";
import { Button } from "@/components/ui/button";
import {
  categorySchema,
  type CategoryInput,
  type CategoryFormValues,
} from "@/lib/validations/schemas";
import type { Category } from "@/lib/types";

export function CategoryForm({
  category,
  onClose,
}: {
  category: Category | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues, undefined, CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: category ?? {
      name_ar: "",
      name_en: "",
      slug: "",
      sort_order: 0,
      is_active: true,
    },
  });

  async function onSubmit(data: CategoryInput) {
    const result = category
      ? await updateCategory(category.id, data)
      : await createCategory(data);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(category ? "تم تحديث التصنيف" : "تم إنشاء التصنيف");
      router.refresh();
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-[var(--radius-lg)] bg-surface p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold">
          {category ? "تعديل تصنيف" : "إضافة تصنيف"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">الاسم (عربي)</label>
            <input {...register("name_ar")} className="w-full rounded border border-border px-3 py-2 text-sm" />
            {errors.name_ar && <p className="mt-1 text-xs text-danger">{errors.name_ar.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">الاسم (إنجليزي)</label>
            <input {...register("name_en")} className="w-full rounded border border-border px-3 py-2 text-sm" />
            {errors.name_en && <p className="mt-1 text-xs text-danger">{errors.name_en.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">الرابط (Slug)</label>
            <input {...register("slug")} className="w-full rounded border border-border px-3 py-2 text-sm" dir="ltr" />
            {errors.slug && <p className="mt-1 text-xs text-danger">{errors.slug.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">الترتيب</label>
              <input type="number" {...register("sort_order")} className="w-full rounded border border-border px-3 py-2 text-sm" />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" {...register("is_active")} className="h-4 w-4 rounded border-border text-brand-600" />
                نشط
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>إلغاء</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "جاري الحفظ..." : "حفظ"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}