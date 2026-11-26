import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { Tags, Coffee } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();

  const [categoriesCount, productsCount, availableCount] = await Promise.all([
    supabase.from("categories").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("is_available", true),
  ]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">نظرة عامة</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4">
          <div className="rounded-full bg-brand-50 p-3 text-brand-700">
            <Tags className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted">التصنيفات</p>
            <p className="text-2xl font-semibold">{categoriesCount.count ?? 0}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="rounded-full bg-brand-50 p-3 text-brand-700">
            <Coffee className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted">المنتجات</p>
            <p className="text-2xl font-semibold">{productsCount.count ?? 0}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="rounded-full bg-green-50 p-3 text-green-700">
            <Coffee className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted">المنتجات المتوفرة</p>
            <p className="text-2xl font-semibold">{availableCount.count ?? 0}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}