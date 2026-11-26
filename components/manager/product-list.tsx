"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductForm } from "./product-form";
import { Pencil, Trash2, Plus, ToggleLeft, ToggleRight } from "lucide-react";
import type { Product, Category } from "@/lib/types";
import { deleteProduct, toggleProductAvailability } from "@/app/manager/dashboard/products/actions";

export function ProductList({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    const result = await deleteProduct(id);
    if (result.error) toast.error(result.error);
    else { toast.success("تم حذف المنتج"); router.refresh(); }
  }

  async function handleToggle(product: Product) {
    const result = await toggleProductAvailability(product.id, !product.is_available);
    if (result.error) toast.error(result.error);
    else { toast.success("تم تحديث حالة التوفر"); router.refresh(); }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setIsCreating(true)}>
          <Plus className="h-4 w-4" /> إضافة منتج
        </Button>
      </div>

      {(isCreating || editing) && (
        <ProductForm
          product={editing}
          categories={categories}
          onClose={() => { setEditing(null); setIsCreating(false); }}
        />
      )}

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-border bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-cream-50 text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3 text-start">المنتج</th>
              <th className="px-4 py-3 text-start">السعر</th>
              <th className="px-4 py-3 text-start">التوفر</th>
              <th className="px-4 py-3 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {initialProducts.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium">{p.name_ar}</div>
                  <div className="text-xs text-muted">{p.name_en}</div>
                </td>
                <td className="px-4 py-3">{p.price.toFixed(2)} ر.س</td>
                <td className="px-4 py-3">
                  <button onClick={() => handleToggle(p)} className="inline-flex items-center gap-1 text-xs">
                    {p.is_available ? (
                      <><ToggleRight className="h-5 w-5 text-green-600" /> متوفر</>
                    ) : (
                      <><ToggleLeft className="h-5 w-5 text-muted" /> غير متوفر</>
                    )}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditing(p)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}>
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}