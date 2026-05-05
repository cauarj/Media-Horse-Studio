import { UsageStatus } from "@/lib/types";
import { USAGE_STATUS_LABELS } from "@/lib/media-options";

const STYLES: Record<UsageStatus, string> = {
  available: "bg-racing/15 text-racing border-racing/30",
  queued: "bg-gold/15 text-gold border-gold/30",
  used: "bg-bone/10 text-bone border-bone/20",
  archived: "bg-editorial/10 text-editorial border-editorial/30",
  rejected:
    "bg-red-900/20 text-red-300/90 border-red-500/30",
};

type Props = { status: UsageStatus };

export function UsageStatusBadge({ status }: Props) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-light tracking-wide",
        STYLES[status],
      ].join(" ")}
    >
      {USAGE_STATUS_LABELS[status]}
    </span>
  );
}
