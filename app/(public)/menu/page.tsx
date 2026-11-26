
import { createClient } from "@/lib/supabase/server";
import type { MenuData } from "@/lib/types";
import { MenuClient } from "@/components/menu/menu-client";

export const dynamic = "force-dynamic";

type MenuPageProps = {
  searchParams: Promise<{
    table?: string;
  }>;
};

async function getMenuData(): Promise<MenuData> {
  const supabase = await createClient();

  const [categoriesRes, productsRes] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order"),

    supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order"),
  ]);

  if (categoriesRes.error) {
    throw new Error("Failed to load menu categories");
  }

  if (productsRes.error) {
    throw new Error("Failed to load menu products");
  }

  return {
    categories: categoriesRes.data ?? [],
    products: productsRes.data ?? [],
  };
}

async function getTableInfo(token: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cafe_tables")
    .select("table_number, branch_id")
    .eq("public_token", token)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error("Failed to validate table QR");
  }

  return data;
}

export default async function MenuPage({
  searchParams,
}: MenuPageProps) {
  const params = await searchParams;
  const token = params.table?.trim();

  const [data, table] = await Promise.all([
    getMenuData(),
    token ? getTableInfo(token) : Promise.resolve(null),
  ]);

  return <MenuClient initialData={data} table={table} />;
}
