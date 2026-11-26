"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function uploadProductImage(formData: FormData) {
  // 1. التحقق من صلاحية المستخدم (يجب أن يكون مديراً)
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") throw new Error("Forbidden");

  // 2. التحقق من الملف
  const file = formData.get("file") as File | null;
  if (!file) return { error: "لم يتم اختيار ملف" };

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { error: "نوع الملف غير مدعوم. استخدم JPG, PNG, WebP, أو GIF" };
  }

  if (file.size > MAX_SIZE) {
    return { error: "حجم الملف يجب أن يكون أقل من 5 ميجابايت" };
  }

  // 3. رفع باستخدام عميل Admin (Service Role)
  const adminClient = createAdminClient();
  const fileExt = file.name.split(".").pop();
  const fileName = `${crypto.randomUUID()}.${fileExt}`;
  const filePath = `products/${fileName}`;

  const { error: uploadError } = await adminClient.storage
    .from("product-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) return { error: uploadError.message };

  // 4. الحصول على الرابط العام
  const { data: urlData } = adminClient.storage
    .from("product-images")
    .getPublicUrl(filePath);

  return { success: true, publicUrl: urlData.publicUrl };
}