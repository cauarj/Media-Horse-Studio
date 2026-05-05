"use client";

import { Race, RaceStatus } from "@/lib/types";
import { RACE_STATUS_OPTIONS } from "@/lib/race-options";
import { RaceStatusBadge } from "./RaceStatusBadge";

type Props = {
  race: Race;
  onStatusChange: (status: RaceStatus) => void;
  onDelete: () => void;
};

export function RaceRow({ race, onStatusChange, onDelete }: Props) {
  const raceDate = new Date(race.race_date).toLocaleDateString("en-GB", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="editorial-card-padded flex flex-col gap-4 border-l-4 border-gold/20">
      {/* Header: Horse name and status */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <h4 className="font-serif text-lg text-bone">{race.horse_name}</h4>
          <p className="text-xs text-editorial">
            {race.client_id} · {race.client_type}
          </p>
        </div>
        <RaceStatusBadge status={race.status} />
      </div>

      {/* Race details grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-editorial text-editorial">
            Date & Time
          </span>
          <p className="text-sm text-bone">
            {raceDate} · {race.race_time}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-editorial text-editorial">
            Race
          </span>
          <p className="text-sm text-bone">
            {race.race_name}
            {race.race_number && ` (#${race.race_number})`}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-editorial text-editorial">
            Racecourse
          </span>
          <p className="text-sm text-bone">{race.racecourse}</p>
        </div>
      </div>

      {/* Source URL if available */}
      {race.source_url && (
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-editorial text-editorial">
            Source
          </span>
          <a
            href={race.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gold hover:text-gold/80 transition truncate"
          >
            {race.source_url}
          </a>
        </div>
      )}

      {/* Status change buttons */}
      <div className="flex flex-wrap gap-2 border-t border-bone/10 pt-4">
        {RACE_STATUS_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onStatusChange(option.value)}
            disabled={race.status === option.value}
            className={[
              "rounded-sm border px-3 py-1.5 text-xs font-light transition",
              race.status === option.value
                ? "border-gold bg-gold/15 text-gold cursor-default"
                : "border-bone/15 text-editorial hover:border-bone/30 hover:text-bone",
            ].join(" ")}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Delete button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onDelete}
          className="rounded-sm border border-editorial/30 bg-ink px-3 py-1.5 text-xs text-editorial hover:border-editorial/50 hover:text-bone transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
