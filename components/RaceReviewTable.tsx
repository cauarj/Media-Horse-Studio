"use client";

import { Race, RaceStatus } from "@/lib/types";
import { RaceRow } from "./RaceRow";
import { EmptyState } from "./EmptyState";

type Props = {
  races: Race[];
  isLoading?: boolean;
  error?: string | null;
  onStatusChange: (id: string, status: RaceStatus) => void;
  onDelete: (id: string) => void;
  onDismissError?: () => void;
};

export function RaceReviewTable({
  races,
  isLoading = false,
  error,
  onStatusChange,
  onDelete,
  onDismissError,
}: Props) {
  if (error) {
    return (
      <div className="editorial-card-padded rounded-sm border border-editorial/20 bg-ink/50 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-light text-editorial">Error</p>
            <p className="text-sm text-bone">{error}</p>
          </div>
          {onDismissError && (
            <button
              type="button"
              onClick={onDismissError}
              className="text-xs text-editorial hover:text-bone transition"
            >
              Dismiss
            </button>
          )}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="editorial-card-padded flex items-center justify-center py-12">
        <p className="text-sm text-editorial">Loading races...</p>
      </div>
    );
  }

  if (races.length === 0) {
    return (
      <EmptyState
        eyebrow="No races"
        title="No races found"
        description="Search for upcoming races or add them manually to get started."
        hint="Use the search controls above to find races"
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="text-sm text-editorial">
        {races.length} race{races.length !== 1 ? "s" : ""} found
      </div>
      <div className="flex flex-col gap-3">
        {races.map((race) => (
          <RaceRow
            key={race.id}
            race={race}
            onStatusChange={(status) => onStatusChange(race.id, status)}
            onDelete={() => onDelete(race.id)}
          />
        ))}
      </div>
    </div>
  );
}
