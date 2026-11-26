import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/ui/logo";
import { Coffee, MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link"; // أضفنا هذا السطر

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col">
      {/* Header */}
      <header className="border-b border-border bg-cream-50/80 backdrop-blur-sm">
        <Container size="lg" className="flex h-16 items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-muted">
            النسخة التأسيسية — قيد التطوير
          </span>
          <Logo />
        </Container>
      </header>

      {/* Hero */}
      <section className="flex flex-1 items-center py-16 sm:py-24">
        <Container size="md">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800">
              <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
              تجربة قهوة مختصة
            </div>

            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              أهلاً بك في <span className="text-brand-700">ليت كافيه</span>
            </h1>

            <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted sm:text-lg">
              قائمة رقمية أنيقة لمشروباتنا المختصة وحلوياتنا. صُممت لتكون سريعة، واضحة،
              ومريحة على هاتفك — تماماً كتجربة القهوة التي نقدمها.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* ربط الزر بصفحة المينيو */}
              <Link href="/menu">
                <Button size="lg" fullWidth className="sm:w-auto">
                  استعراض المينيو
                  <ArrowLeft className="h-4 w-4 -scale-x-100" aria-hidden="true" />
                </Button>
              </Link>
              
              <Button size="lg" variant="secondary" disabled>
                <MapPin className="h-4 w-4" aria-hidden="true" />
                المدينة المنورة
              </Button>
            </div>

            <p className="mt-3 text-xs text-stone-400">
              * الأزرار معطلة مؤقتاً حتى يتم ربط المينيو وقاعدة البيانات في
              المراحل القادمة. (تم ربط زر المينيو الآن)
            </p>
          </div>

          {/* Design Tokens Preview */}
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            <Card>
              <span className="mb-2 block h-10 w-10 rounded-full bg-brand-700" />
              <h2 className="text-sm font-semibold">Muted Burgundy</h2>
              <p className="mt-1 text-xs text-muted">اللون الأساسي للهوية</p>
            </Card>
            <Card>
              <span className="mb-2 block h-10 w-10 rounded-full border border-border bg-cream-100" />
              <h2 className="text-sm font-semibold">Warm Cream</h2>
              <p className="mt-1 text-xs text-muted">الخلفية المريحة</p>
            </Card>
            <Card>
              <span className="mb-2 block h-10 w-10 rounded-full bg-stone-800" />
              <h2 className="text-sm font-semibold">Warm Stone</h2>
              <p className="mt-1 text-xs text-muted">النصوص الثانوية</p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-cream-50 py-6">
        <Container
          size="lg"
          className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row"
        >
          <span>© {new Date().getFullYear()} Leet Café — ليت كافيه</span>
          <span>المدينة المنورة، المملكة العربية السعودية</span>
        </Container>
      </footer>
    </main>
  );
}