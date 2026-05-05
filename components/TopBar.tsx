export function TopBar() {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-bone/10 bg-ink/85 px-10 py-5 backdrop-blur">
      <div className="flex items-center gap-6">
        <span className="editorial-eyebrow">Studio</span>
        <span className="hidden text-sm text-editorial sm:inline">{today}</span>
      </div>
      <div className="flex items-center gap-6">
        <span className="hidden text-xs uppercase tracking-editorial text-editorial md:inline">
          Phase 1 · UI Foundation
        </span>
        <span className="flex h-2 w-2 rounded-full bg-gold" aria-hidden />
      </div>
    </header>
  );
}
