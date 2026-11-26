"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Tags, Coffee, LogOut } from "lucide-react";
import { logout } from "@/app/manager/login/actions";
import { cn } from "@/lib/utils";

const links = [
  { href: "/manager/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/manager/dashboard/categories", label: "التصنيفات", icon: Tags },
  { href: "/manager/dashboard/products", label: "المنتجات", icon: Coffee },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-e border-border bg-surface p-4 lg:block">
      <div className="mb-8 flex items-center gap-2 px-2">
        <span className="text-lg font-semibold">لوحة التحكم</span>
      </div>
      <nav className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-50 text-brand-800"
                  : "text-muted hover:bg-cream-50 hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-8">
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium text-danger hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            تسجيل الخروج
          </button>
        </form>
      </div>
    </aside>
  );
}