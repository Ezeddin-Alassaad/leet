
import { z } from "zod";

export const categorySchema = z.object({
  name_ar: z.string().min(1, "الاسم العربي مطلوب").max(100),
  name_en: z.string().min(1, "الاسم الإنجليزي مطلوب").max(100),
  slug: z
    .string()
    .min(1, "الرابط مطلوب")
    .max(100)
    .regex(/^[a-z0-9-]+$/, "الرابط يجب أن يحتوي على أحرف صغيرة وأرقام وشرطات فقط"),
  sort_order: z.coerce.number().int().min(0),
  is_active: z.boolean(),
});

export type CategoryFormValues = z.input<typeof categorySchema>;
export type CategoryInput = z.output<typeof categorySchema>;

export const productSchema = z.object({
  category_id: z.string().uuid("التصنيف مطلوب"),
  name_ar: z.string().min(1, "الاسم العربي مطلوب").max(100),
  name_en: z.string().min(1, "الاسم الإنجليزي مطلوب").max(100),
  description_ar: z.string().max(500).optional().nullable(),
  description_en: z.string().max(500).optional().nullable(),
  price: z.coerce.number().min(0, "السعر يجب أن يكون 0 أو أكثر"),
  image_url: z.string().url("رابط الصورة غير صالح").optional().nullable().or(z.literal("")),
  is_available: z.boolean(),
  is_active: z.boolean(),
  sort_order: z.coerce.number().int().min(0),
});

export type ProductFormValues = z.input<typeof productSchema>;
export type ProductInput = z.output<typeof productSchema>;
