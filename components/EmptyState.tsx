type EmptyStateProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  hint?: string;
};

export function EmptyState({
  eyebrow,
  title,
  description,
  hint,
}: EmptyStateProps) {
  return (
    <div className="editorial-card flex min-h-[320px] flex-col items-center justify-center gap-4 p-12 text-center">
      {eyebrow ? <span className="editorial-eyebrow">{eyebrow}</span> : null}
      <h2 className="max-w-md font-serif text-2xl leading-tight text-bone">
        {title}
      </h2>
      {description ? (
        <p className="max-w-md text-sm leading-relaxed text-editorial">
          {description}
        </p>
      ) : null}
      {hint ? (
        <p className="mt-2 max-w-md text-xs uppercase tracking-editorial text-editorial/70">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
