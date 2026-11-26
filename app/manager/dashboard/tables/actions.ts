"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") throw new Error("Forbidden");
  return supabase;
}

export async function createTable(tableNumber: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("cafe_tables").insert({ table_number: tableNumber });
  if (error) return { error: error.message };
  revalidatePath("/manager/dashboard/tables");
  return { success: true };
}

export async function toggleTableStatus(id: string, isActive: boolean) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("cafe_tables").update({ is_active: isActive }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/manager/dashboard/tables");
  return { success: true };
}