import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  size?: number;
  withText?: boolean;
};

export function Logo({ className, size = 44, withText = true }: LogoProps) {
  return (
    <div className={cn("flex flex-row-reverse items-center gap-3", className)}>
      <div
        className="relative shrink-0"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt="شعار ليت كافيه"
          fill
          sizes={`${size}px`}
          priority
          className="object-contain rounded-full"
        />
      </div>
      {withText && (
        <div className="flex flex-col leading-tight text-right">
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            Leet Café
          </span>
          <span className="text-xs text-muted">ليت كافيه — المدينة المنورة</span>
        </div>
      )}
    </div>
  );
}