import { ClientStatus } from "@/lib/types";

type StatusBadgeProps = {
  status: ClientStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const isActive = status === "active";

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-light tracking-wide",
        isActive
          ? "bg-racing/10 text-racing"
          : "bg-editorial/10 text-editorial",
      ].join(" ")}
    >
      <span
        className={[
          "h-1.5 w-1.5 rounded-full",
          isActive ? "bg-racing" : "bg-editorial",
        ].join(" ")}
        aria-hidden
      />
      {isActive ? "Active" : "Paused"}
    </span>
  );
}
