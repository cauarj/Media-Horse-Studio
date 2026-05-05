"use client";

import { useMemo, useState } from "react";
import { Client, ImageType, Priority, UsageStatus } from "@/lib/types";
import { useClientMedia } from "@/lib/use-client-media";
import { MediaUpload } from "./MediaUpload";
import { MediaCard } from "./MediaCard";
import { MediaFilters, MediaFilterState } from "./MediaFilters";
import { SectionHeading } from "./SectionHeading";

type Props = {
  client: Client;
};

export function MediaLibrary({ client }: Props) {
  const {
    media,
    isLoaded,
    error,
    addMedia,
    updateMedia,
    setPreferred,
    clearPreferred,
    deleteMedia,
    dismissError,
  } = useClientMedia(client.id);

  const [filters, setFilters] = useState<MediaFilterState>({
    imageType: "all",
    status: "all",
    priority: "all",
  });

  const visible = useMemo(() => {
    return media.filter((m) => {
      if (filters.imageType !== "all" && m.image_type !== filters.imageType)
        return false;
      if (filters.status !== "all" && m.usage_status !== filters.status)
        return false;
      if (filters.priority !== "all" && m.priority !== filters.priority)
        return false;
      return true;
    });
  }, [media, filters]);

  if (!isLoaded) {
    return <div className="text-editorial">Loading library...</div>;
  }

  const totalCount = media.length;
  const availableCount = media.filter(
    (m) => m.usage_status === "available"
  ).length;
  const queuedCount = media.filter((m) => m.usage_status === "queued").length;
  const usedCount = media.filter((m) => m.usage_status === "used").length;
  const preferred = media.find((m) => m.is_preferred);

  const noUsableImages = totalCount === 0 || availableCount + queuedCount === 0;

  const handleUpload = (input: {
    file_path: string;
    original_filename: string;
  }) =>
    addMedia({
      client_id: client.id,
      file_path: input.file_path,
      original_filename: input.original_filename,
    });

  const handleTogglePreferred = (id: string) => {
    const target = media.find((m) => m.id === id);
    if (target?.is_preferred) {
      clearPreferred(client.id);
    } else {
      setPreferred(id, client.id);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {error ? (
        <div className="flex items-start justify-between gap-3 rounded-sm border border-red-500/30 bg-red-900/10 px-4 py-3 text-sm text-red-200">
          <span>{error}</span>
          <button
            type="button"
            onClick={dismissError}
            className="text-xs uppercase tracking-editorial text-red-200/80 hover:text-red-100"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <section>
        <SectionHeading
          eyebrow="Brand safety"
          title="Manual uploads only"
          description="Instagram is stored as reference only. Never auto-scraped. Every image used by Media Horse must be uploaded and approved manually."
        />
        <MediaUpload onUpload={handleUpload} />
      </section>

      {noUsableImages ? (
        <div className="rounded-sm border border-gold/40 bg-gold/5 px-5 py-4">
          <p className="editorial-eyebrow text-gold">Warning</p>
          <p className="mt-2 font-serif text-lg text-bone">
            {totalCount === 0
              ? "This client has no approved images yet."
              : "No images currently available or queued for this client."}
          </p>
          <p className="mt-1 text-sm text-editorial">
            {totalCount === 0
              ? "Upload at least one image before generating racecards or winning cards."
              : "All images are used, archived or rejected. Make some images Available before generating new assets."}
          </p>
        </div>
      ) : null}

      <section>
        <SectionHeading
          eyebrow="Library"
          title="Approved media"
          description={
            preferred
              ? `Preferred image for racecards: ${preferred.original_filename}.`
              : "No preferred image set yet. Mark one image as preferred to suggest it for racecard generation."
          }
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-6">
          <Stat label="Total" value={totalCount} />
          <Stat label="Available" value={availableCount} accent="racing" />
          <Stat label="Queued" value={queuedCount} accent="gold" />
          <Stat label="Used" value={usedCount} />
        </div>

        <div className="mb-6">
          <MediaFilters
            state={filters}
            onChange={setFilters}
            totalCount={totalCount}
            visibleCount={visible.length}
          />
        </div>

        {visible.length === 0 ? (
          <div className="editorial-card flex min-h-[240px] flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="editorial-eyebrow">Nothing to show</span>
            <p className="max-w-md text-sm text-editorial">
              {totalCount === 0
                ? "No images uploaded yet. Use the upload control above to add your first approved image."
                : "No images match the current filters. Clear filters to view all images."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((m) => (
              <MediaCard
                key={m.id}
                media={m}
                onUpdateType={(id, value) =>
                  updateMedia(id, { image_type: value })
                }
                onUpdateStatus={(id, value) =>
                  updateMedia(id, { usage_status: value })
                }
                onUpdatePriority={(id, value) =>
                  updateMedia(id, { priority: value })
                }
                onUpdateNotes={(id, value) => updateMedia(id, { notes: value })}
                onTogglePreferred={handleTogglePreferred}
                onDelete={deleteMedia}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "racing" | "gold";
}) {
  const color =
    accent === "racing"
      ? "text-racing"
      : accent === "gold"
        ? "text-gold"
        : "text-bone";
  return (
    <div className="editorial-card flex flex-col gap-2 p-4">
      <span className="editorial-eyebrow">{label}</span>
      <span className={`font-serif text-3xl ${color}`}>{value}</span>
    </div>
  );
}
