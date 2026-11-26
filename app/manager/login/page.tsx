import { LoginForm } from "@/components/manager/login-form";
import { Logo } from "@/components/ui/logo";

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-cream-100 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo size={56} />
        </div>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
          <h1 className="mb-6 text-center text-lg font-semibold">
            لوحة التحكم
          </h1>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}