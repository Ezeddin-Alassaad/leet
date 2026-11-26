"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { productSchema, type ProductInput } from "@/lib/validations/schemas";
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

export async function createProduct(input: unknown) {
  const supabase = await requireAdmin();
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase.from("products").insert(parsed.data);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/products");
  revalidatePath("/menu");
  return { success: true };
}

export async function updateProduct(id: string, input: unknown) {
  const supabase = await requireAdmin();
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase
    .from("products")
    .update(parsed.data)
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/products");
  revalidatePath("/menu");
  return { success: true };
}

export async function deleteProduct(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/products");
  revalidatePath("/menu");
  return { success: true };
}

export async function toggleProductAvailability(id: string, is_available: boolean) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("products")
    .update({ is_available })
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/manager/dashboard/products");
  revalidatePath("/menu");
  return { success: true };
}