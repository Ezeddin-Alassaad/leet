import { createClient } from "@/lib/supabase/server";
import { ProductList } from "@/components/manager/product-list";
import type { Category } from "@/lib/types";

export default async function ProductsPage() {
  const supabase = await createClient();

  const [productsRes, categoriesRes] = await Promise.all([
    supabase.from("products").select("*").order("sort_order", { ascending: true }),
    supabase.from("categories").select("*").eq("is_active", true).order("sort_order"),
  ]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">إدارة المنتجات</h1>
      <ProductList
        initialProducts={productsRes.data ?? []}
        categories={(categoriesRes.data ?? []) as Category[]}
      />
    </div>
  );
}