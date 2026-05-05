"use client";

import { ImageType, Priority, UsageStatus } from "@/lib/types";
import {
  IMAGE_TYPES,
  PRIORITIES,
  USAGE_STATUSES,
} from "@/lib/media-options";

export type MediaFilterState = {
  imageType: ImageType | "all";
  status: UsageStatus | "all";
  priority: Priority | "all";
};

type Props = {
  state: MediaFilterState;
  onChange: (next: MediaFilterState) => void;
  totalCount: number;
  visibleCount: number;
};

export function MediaFilters({
  state,
  onChange,
  totalCount,
  visibleCount,
}: Props) {
  const reset = () =>
    onChange({ imageType: "all", status: "all", priority: "all" });

  const hasFilter =
    state.imageType !== "all" ||
    state.status !== "all" ||
    state.priority !== "all";

  return (
    <div className="editorial-card-padded flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="editorial-eyebrow">Filter library</span>
        <span className="text-xs text-editorial">
          {visibleCount} of {totalCount} {totalCount === 1 ? "image" : "images"}
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-editorial text-editorial">
            Type
          </label>
          <select
            value={state.imageType}
            onChange={(e) =>
              onChange({
                ...state,
                imageType: e.target.value as ImageType | "all",
              })
            }
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          >
            <option value="all">All types</option>
            {IMAGE_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-editorial text-editorial">
            Status
          </label>
          <select
            value={state.status}
            onChange={(e) =>
              onChange({
                ...state,
                status: e.target.value as UsageStatus | "all",
              })
            }
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          >
            <option value="all">All statuses</option>
            {USAGE_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-editorial text-editorial">
            Priority
          </label>
          <select
            value={state.priority}
            onChange={(e) =>
              onChange({
                ...state,
                priority: e.target.value as Priority | "all",
              })
            }
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          >
            <option value="all">All priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilter ? (
        <button
          type="button"
          onClick={reset}
          className="self-start text-xs font-light text-gold hover:text-bone transition"
        >
          Clear filters
        </button>
      ) : null}
    </div>
  );
}
