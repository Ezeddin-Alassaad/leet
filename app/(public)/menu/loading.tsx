export default function MenuLoading() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b border-border bg-cream-50/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="h-6 w-24 animate-pulse rounded bg-stone-200" />
          <div className="h-8 w-12 animate-pulse rounded-full bg-stone-200" />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 h-10 w-full animate-pulse rounded-[var(--radius-md)] bg-stone-200" />
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-8 w-20 shrink-0 animate-pulse rounded-full bg-stone-200"
            />
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-64 animate-pulse rounded-[var(--radius-lg)] bg-stone-200"
            />
          ))}
        </div>
      </main>
    </div>
  );
}