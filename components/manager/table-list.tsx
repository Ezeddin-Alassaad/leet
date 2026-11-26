"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QRCodeCanvas } from "qrcode.react";
import { Plus, ToggleLeft, ToggleRight, Download } from "lucide-react";
import type { CafeTable } from "@/lib/types";
import { createTable, toggleTableStatus } from "@/app/manager/dashboard/tables/actions";

export function TableList({ initialTables }: { initialTables: CafeTable[] }) {
  const [newTableNumber, setNewTableNumber] = useState("");
  const router = useRouter();

  async function handleCreate() {
    if (!newTableNumber) return toast.error("أدخل رقم الطاولة");
    const result = await createTable(newTableNumber);
    if (result.error) toast.error(result.error);
    else {
      toast.success("تم إنشاء الطاولة");
      setNewTableNumber("");
      router.refresh();
    }
  }

  async function handleToggle(table: CafeTable) {
    const result = await toggleTableStatus(table.id, !table.is_active);
    if (result.error) toast.error(result.error);
    else router.refresh();
  }

  function downloadQR(table: CafeTable) {
    const canvas = document.getElementById(`qr-${table.id}`) as HTMLCanvasElement;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `table-${table.table_number}-qr.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="رقم الطاولة (مثلاً 1 أو VIP-1)"
          value={newTableNumber}
          onChange={(e) => setNewTableNumber(e.target.value)}
          className="rounded border border-border px-3 py-2 text-sm"
        />
        <Button onClick={handleCreate}><Plus className="h-4 w-4" /> إضافة</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {initialTables.map((table) => (
          <div key={table.id} className="rounded border border-border bg-surface p-4 flex flex-col items-center">
            <h3 className="font-semibold text-lg mb-2">طاولة {table.table_number}</h3>
            
            {/* رسم QR */}
            <div className="bg-white p-2 rounded">
              <QRCodeCanvas
                id={`qr-${table.id}`}
                value={`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/menu?table=${encodeURIComponent(table.public_token)}`}
                size={150}
                level={"H"}
                includeMargin={true}
              />
            </div>

            <div className="flex gap-2 mt-4">
              <Button variant="secondary" size="sm" onClick={() => downloadQR(table)}>
                <Download className="h-4 w-4" /> تحميل PNG
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleToggle(table)}>
                {table.is_active ? <ToggleRight className="text-green-600" /> : <ToggleLeft className="text-muted" />}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}