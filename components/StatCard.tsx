type StatCardProps = {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "default" | "gold" | "racing" | "muted";
};

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: StatCardProps) {
  const accent =
    tone === "gold"
      ? "text-gold"
      : tone === "racing"
        ? "text-racing"
        : tone === "muted"
          ? "text-editorial"
          : "text-bone";

  return (
    <div className="editorial-card-padded flex flex-col gap-4">
      <span className="editorial-eyebrow">{label}</span>
      <span className={`font-serif text-5xl leading-none ${accent}`}>
        {value}
      </span>
      {hint ? (
        <span className="text-xs text-editorial leading-relaxed">{hint}</span>
      ) : null}
    </div>
  );
}
