import { createClient } from "@/lib/supabase/server";
import { CategoryList } from "@/components/manager/category-list";

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">إدارة التصنيفات</h1>
      <CategoryList initialCategories={categories ?? []} />
    </div>
  );
}