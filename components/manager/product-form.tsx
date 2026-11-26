"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import {
  productSchema,
  type ProductInput,
  type ProductFormValues,
} from "@/lib/validations/schemas";
import { createProduct, updateProduct } from "@/app/manager/dashboard/products/actions";
import { uploadProductImage } from "@/lib/storage/upload";
import { Button } from "@/components/ui/button";
import type { Product, Category } from "@/lib/types";

export function ProductForm({
  product,
  categories,
  onClose,
}: {
  product: Product | null;
  categories: Category[];
  onClose: () => void;
}) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState(product?.image_url ?? "");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues, undefined, ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: product ?? {
      category_id: categories[0]?.id ?? "",
      name_ar: "",
      name_en: "",
      description_ar: "",
      description_en: "",
      price: 0,
      image_url: "",
      is_available: true,
      is_active: true,
      sort_order: 0,
    },
  });

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const result = await uploadProductImage(formData);
    setUploading(false);

    if (result.error) {
      toast.error(result.error);
    } else if (result.publicUrl) {
      setImageUrl(result.publicUrl);
      setValue("image_url", result.publicUrl);
      toast.success("تم رفع الصورة");
    }
  }

  async function onSubmit(data: ProductInput) {
    const result = product
      ? await updateProduct(product.id, data)
      : await createProduct(data);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(product ? "تم تحديث المنتج" : "تم إنشاء المنتج");
      router.refresh();
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[var(--radius-lg)] bg-surface p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold">
          {product ? "تعديل منتج" : "إضافة منتج"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">التصنيف</label>
            <select {...register("category_id")} className="w-full rounded border border-border px-3 py-2 text-sm">
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name_ar}</option>
              ))}
            </select>
            {errors.category_id && <p className="mt-1 text-xs text-danger">{errors.category_id.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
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
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">الوصف (عربي)</label>
            <textarea {...register("description_ar")} rows={2} className="w-full rounded border border-border px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">الوصف (إنجليزي)</label>
            <textarea {...register("description_en")} rows={2} className="w-full rounded border border-border px-3 py-2 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">السعر (ر.س)</label>
              <input type="number" step="0.01" {...register("price")} className="w-full rounded border border-border px-3 py-2 text-sm" />
              {errors.price && <p className="mt-1 text-xs text-danger">{errors.price.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">الترتيب</label>
              <input type="number" {...register("sort_order")} className="w-full rounded border border-border px-3 py-2 text-sm" />
            </div>
          </div>

          {/* رفع الصورة */}
          <div>
            <label className="mb-1 block text-sm font-medium">الصورة</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="block w-full text-sm" />
            {uploading && <p className="mt-1 text-xs text-muted">جاري الرفع...</p>}
            {imageUrl && (
              <img src={imageUrl} alt="معاينة" className="mt-2 h-20 w-20 rounded object-cover" />
            )}
            <input type="hidden" {...register("image_url")} value={imageUrl} />
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register("is_available")} className="h-4 w-4" /> متوفر
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register("is_active")} className="h-4 w-4" /> نشط
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>إلغاء</Button>
            <Button type="submit" disabled={isSubmitting || uploading}>
              {isSubmitting ? "جاري الحفظ..." : "حفظ"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}