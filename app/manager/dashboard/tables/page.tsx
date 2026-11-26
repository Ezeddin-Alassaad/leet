import { createClient } from "@/lib/supabase/server";
import { TableList } from "@/components/manager/table-list";

export default async function TablesPage() {
  const supabase = await createClient();
  const { data: tables } = await supabase.from("cafe_tables").select("*").order("table_number");
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">إدارة الطاولات</h1>
      <TableList initialTables={tables ?? []} />
    </div>
  );
}