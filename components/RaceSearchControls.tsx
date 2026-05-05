"use client";

import { useState } from "react";
import { addDays, today } from "@/lib/date-helpers";
import { PROVIDERS, ProviderId } from "@/lib/providers";

export type DatePreset = "today" | "tomorrow" | "next3" | "custom";

export type SearchInput = {
  providerId: ProviderId;
  preset: DatePreset;
  customDate: string;
};

type Props = {
  isSearching: boolean;
  onSearch: (input: { providerId: ProviderId; range: { start: string; end: string } }) => void;
  onAddManual: () => void;
};

export function RaceSearchControls({
  isSearching,
  onSearch,
  onAddManual,
}: Props) {
  const [providerId, setProviderId] = useState<ProviderId>("mock");
  const [preset, setPreset] = useState<DatePreset>("tomorrow");
  const [customDate, setCustomDate] = useState<string>(today());

  const provider = PROVIDERS.find((p) => p.id === providerId)!;

  const computeRange = () => {
    const t = today();
    if (preset === "today") return { start: t, end: t };
    if (preset === "tomorrow") {
      const d = addDays(t, 1);
      return { start: d, end: d };
    }
    if (preset === "next3") {
      return { start: t, end: addDays(t, 2) };
    }
    return { start: customDate, end: customDate };
  };

  const handleSubmit = () => {
    if (!provider.isAvailable) return;
    onSearch({ providerId, range: computeRange() });
  };

  const presetOptions: { value: DatePreset; label: string }[] = [
    { value: "today", label: "Today" },
    { value: "tomorrow", label: "Tomorrow" },
    { value: "next3", label: "Next 3 days" },
    { value: "custom", label: "Custom date" },
  ];

  return (
    <div className="editorial-card-padded flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="editorial-eyebrow">Race search</span>
        <span className="text-sm text-editorial">
          Pick a date range and a data provider. No real scraping is performed
          in this version.
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-[10px] uppercase tracking-editorial text-editorial">
          Date
        </span>
        <div className="flex flex-wrap gap-2">
          {presetOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPreset(opt.value)}
              className={[
                "rounded-sm border px-3 py-1.5 text-xs font-light transition",
                preset === opt.value
                  ? "border-gold bg-gold/15 text-gold"
                  : "border-bone/15 bg-transparent text-editorial hover:border-bone/30 hover:text-bone",
              ].join(" ")}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {preset === "custom" ? (
          <input
            type="date"
            value={customDate}
            onChange={(e) => setCustomDate(e.target.value)}
            className="self-start rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-[10px] uppercase tracking-editorial text-editorial">
          Data provider
        </span>
        <div className="flex flex-col gap-2">
          {PROVIDERS.map((p) => (
            <label
              key={p.id}
              className={[
                "flex cursor-pointer items-start gap-3 rounded-sm border px-4 py-3 text-sm transition",
                providerId === p.id
                  ? "border-gold/50 bg-gold/5"
                  : "border-bone/10 bg-bone/[0.02] hover:bg-bone/[0.04]",
                p.isAvailable ? "" : "opacity-60",
              ].join(" ")}
            >
              <input
                type="radio"
                name="provider"
                value={p.id}
                checked={providerId === p.id}
                onChange={() => setProviderId(p.id)}
                disabled={!p.isAvailable}
                className="mt-1 accent-gold"
              />
              <span className="flex flex-col gap-1">
                <span className="flex items-center gap-2">
                  <span className="text-bone">{p.label}</span>
                  {!p.isAvailable ? (
                    <span className="rounded-full border border-editorial/30 bg-ink px-2 py-0.5 text-[10px] uppercase tracking-editorial text-editorial">
                      Phase 9
                    </span>
                  ) : null}
                </span>
                <span className="text-xs text-editorial leading-relaxed">
                  {p.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-bone/10 pt-4 md:flex-row md:items-center md:justify-between">
        <button
          type="button"
          onClick={onAddManual}
          className="rounded-sm border border-bone/15 bg-transparent px-4 py-2.5 text-sm font-light text-editorial hover:border-bone/30 hover:text-bone transition"
        >
          + Add race manually
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSearching || !provider.isAvailable}
          className="rounded-sm border border-gold bg-gold/10 px-5 py-2.5 text-sm font-light text-gold hover:bg-gold/20 hover:text-bone disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isSearching ? "Searching..." : "Search upcoming races"}
        </button>
      </div>
    </div>
  );
}
