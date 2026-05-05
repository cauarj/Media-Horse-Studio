import { Priority } from "@/lib/types";
import { PRIORITY_LABELS } from "@/lib/media-options";

const STYLES: Record<Priority, string> = {
  high: "text-gold",
  medium: "text-bone",
  low: "text-editorial",
};

type Props = { priority: Priority };

export function PriorityBadge({ priority }: Props) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-editorial",
        STYLES[priority],
      ].join(" ")}
    >
      <span
        className={[
          "h-1 w-3",
          priority === "high"
            ? "bg-gold"
            : priority === "medium"
              ? "bg-bone/60"
              : "bg-editorial/60",
        ].join(" ")}
        aria-hidden
      />
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
