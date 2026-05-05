"use client";

import { useState } from "react";
import { ClientMedia, ImageType, Priority, UsageStatus } from "@/lib/types";
import {
  IMAGE_TYPES,
  IMAGE_TYPE_LABELS,
  PRIORITIES,
  USAGE_STATUSES,
} from "@/lib/media-options";
import { formatDate } from "@/lib/format-date";
import { PriorityBadge } from "./PriorityBadge";
import { UsageStatusBadge } from "./UsageStatusBadge";

type Props = {
  media: ClientMedia;
  onUpdateType: (id: string, type: ImageType) => void;
  onUpdateStatus: (id: string, status: UsageStatus) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onTogglePreferred: (id: string) => void;
  onDelete: (id: string) => void;
};

export function MediaCard({
  media,
  onUpdateType,
  onUpdateStatus,
  onUpdatePriority,
  onUpdateNotes,
  onTogglePreferred,
  onDelete,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [notesDraft, setNotesDraft] = useState(media.notes || "");

  return (
    <div
      className={[
        "editorial-card flex flex-col overflow-hidden",
        media.is_preferred ? "ring-1 ring-gold/40" : "",
      ].join(" ")}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.file_path}
          alt={media.original_filename}
          className="h-full w-full object-cover"
        />
        {media.is_preferred ? (
          <div className="absolute left-3 top-3 rounded-full border border-gold/60 bg-ink/80 px-2.5 py-1 text-[10px] uppercase tracking-editorial text-gold">
            Preferred
          </div>
        ) : null}
        <div className="absolute right-3 top-3">
          <UsageStatusBadge status={media.usage_status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1 overflow-hidden">
            <span className="truncate text-sm text-bone" title={media.original_filename}>
              {media.original_filename}
            </span>
            <span className="text-[11px] uppercase tracking-editorial text-editorial">
              {IMAGE_TYPE_LABELS[media.image_type]}
            </span>
          </div>
          <PriorityBadge priority={media.priority} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-editorial">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-editorial">
              Uploaded
            </span>
            <span>{formatDate(media.uploaded_at)}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-editorial">
              Last used
            </span>
            <span>{formatDate(media.last_used_at)}</span>
          </div>
        </div>

        {media.notes && !isEditing ? (
          <p className="text-xs leading-relaxed text-editorial line-clamp-3">
            {media.notes}
          </p>
        ) : null}

        {isEditing ? (
          <div className="flex flex-col gap-3 border-t border-bone/10 pt-3">
            <div className="flex flex-col gap-1.5">
              <label className="editorial-eyebrow">Type</label>
              <select
                value={media.image_type}
                onChange={(e) =>
                  onUpdateType(media.id, e.target.value as ImageType)
                }
                className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
              >
                {IMAGE_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="editorial-eyebrow">Status</label>
              <select
                value={media.usage_status}
                onChange={(e) =>
                  onUpdateStatus(media.id, e.target.value as UsageStatus)
                }
                className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
              >
                {USAGE_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="editorial-eyebrow">Priority</label>
              <select
                value={media.priority}
                onChange={(e) =>
                  onUpdatePriority(media.id, e.target.value as Priority)
                }
                className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="editorial-eyebrow">Notes</label>
              <textarea
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                onBlur={() => {
                  if (notesDraft !== (media.notes || "")) {
                    onUpdateNotes(media.id, notesDraft);
                  }
                }}
                rows={3}
                placeholder="Internal notes about this image"
                className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onTogglePreferred(media.id)}
                className={[
                  "rounded-sm border px-3 py-2 text-xs font-light transition",
                  media.is_preferred
                    ? "border-gold/40 bg-gold/15 text-gold hover:bg-gold/25"
                    : "border-gold/30 bg-transparent text-gold hover:bg-gold/10",
                ].join(" ")}
              >
                {media.is_preferred
                  ? "Unmark preferred for racecards"
                  : "Mark preferred for racecards"}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (
                    confirm(
                      `Delete ${media.original_filename}? This cannot be undone.`
                    )
                  ) {
                    onDelete(media.id);
                  }
                }}
                className="rounded-sm border border-red-500/30 bg-red-900/10 px-3 py-2 text-xs font-light text-red-200 hover:bg-red-900/20 transition"
              >
                Delete image
              </button>
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setIsEditing((v) => !v)}
          className="mt-auto self-start text-xs font-light text-gold hover:text-bone transition"
        >
          {isEditing ? "Done" : "Edit"}
        </button>
      </div>
    </div>
  );
}
