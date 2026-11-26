"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { categorySchema, type CategoryInput } from "@/lib/validations/schemas";
import { revalidatePath } from "next/cache";

async function requireAdmin() {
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
  return supabase;
}

export async function createCategory(input: unknown) {
  const supabase = await requireAdmin();
  const parsed = categorySchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase.from("categories").insert(parsed.data);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/categories");
  revalidatePath("/menu");
  return { success: true };
}

export async function updateCategory(id: string, input: unknown) {
  const supabase = await requireAdmin();
  const parsed = categorySchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase
    .from("categories")
    .update(parsed.data)
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/categories");
  revalidatePath("/menu");
  return { success: true };
}

export async function deleteCategory(id: string) {
  const supabase = await requireAdmin();

  // التحقق من عدم وجود منتجات مرتبطة (اختياري، يمكن الاعتماد على ON DELETE CASCADE)
  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("category_id", id);

  if (count && count > 0) {
    return { error: "لا يمكن حذف تصنيف يحتوي على منتجات. احذف المنتجات أولاً." };
  }

  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/categories");
  revalidatePath("/menu");
  return { success: true };
}