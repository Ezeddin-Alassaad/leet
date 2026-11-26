"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function MenuError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Menu error:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 text-center">
      <h2 className="text-lg font-semibold text-foreground">
        حدث خطأ أثناء تحميل المينيو
      </h2>
      <p className="mt-2 max-w-sm text-sm text-muted">
        {error.message || "يرجى المحاولة مرة أخرى."}
      </p>
      <Button onClick={reset} className="mt-6" size="lg">
        إعادة المحاولة
      </Button>
    </div>
  );
}