import { RaceStatus } from "@/lib/types";
import { RACE_STATUS_LABELS } from "@/lib/race-options";

const STYLES: Record<RaceStatus, string> = {
  found: "bg-bone/10 text-bone border-bone/20",
  needs_review: "bg-gold/15 text-gold border-gold/30",
  approved: "bg-racing/20 text-racing border-racing/40",
  generated: "bg-racing/40 text-bone border-racing/60",
  skipped: "bg-editorial/10 text-editorial border-editorial/30",
};

type Props = { status: RaceStatus };

export function RaceStatusBadge({ status }: Props) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-light tracking-wide whitespace-nowrap",
        STYLES[status],
      ].join(" ")}
    >
      {RACE_STATUS_LABELS[status]}
    </span>
  );
}
