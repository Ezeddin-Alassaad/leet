"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CategoryForm } from "./category-form";
import { Pencil, Trash2, Plus } from "lucide-react";
import type { Category } from "@/lib/types";
import { deleteCategory } from "@/app/manager/dashboard/categories/actions";

export function CategoryList({ initialCategories }: { initialCategories: Category[] }) {
  const [editing, setEditing] = useState<Category | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذا التصنيف؟")) return;
    const result = await deleteCategory(id);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("تم حذف التصنيف");
      router.refresh();
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setIsCreating(true)}>
          <Plus className="h-4 w-4" /> إضافة تصنيف
        </Button>
      </div>

      {(isCreating || editing) && (
        <CategoryForm
          category={editing}
          onClose={() => {
            setEditing(null);
            setIsCreating(false);
          }}
        />
      )}

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-border bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-cream-50 text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3 text-start">الاسم (عربي)</th>
              <th className="px-4 py-3 text-start">الاسم (إنجليزي)</th>
              <th className="px-4 py-3 text-start">الترتيب</th>
              <th className="px-4 py-3 text-start">الحالة</th>
              <th className="px-4 py-3 text-start">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {initialCategories.map((cat) => (
              <tr key={cat.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">{cat.name_ar}</td>
                <td className="px-4 py-3">{cat.name_en}</td>
                <td className="px-4 py-3">{cat.sort_order}</td>
                <td className="px-4 py-3">
                  {cat.is_active ? (
                    <span className="text-green-700">نشط</span>
                  ) : (
                    <span className="text-danger">مخفي</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditing(cat)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(cat.id)}>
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