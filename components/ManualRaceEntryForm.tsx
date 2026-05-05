"use client";

import { useState } from "react";
import { Client, RaceCandidate } from "@/lib/types";
import { today } from "@/lib/date-helpers";

type Props = {
  clients: Client[];
  onSubmit: (data: RaceCandidate) => void;
  onCancel: () => void;
};

export function ManualRaceEntryForm({ clients, onSubmit, onCancel }: Props) {
  const activeClients = clients.filter((c) => c.status === "active");

  const [clientId, setClientId] = useState<string>(
    activeClients[0]?.id || ""
  );
  const [raceDate, setRaceDate] = useState<string>(today());
  const [raceTime, setRaceTime] = useState<string>("14:00");
  const [racecourse, setRacecourse] = useState<string>("");
  const [horseName, setHorseName] = useState<string>("");
  const [raceName, setRaceName] = useState<string>("");
  const [raceNumber, setRaceNumber] = useState<string>("");
  const [sourceUrl, setSourceUrl] = useState<string>("");

  const selectedClient = clients.find((c) => c.id === clientId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) return;
    onSubmit({
      client_id: selectedClient.id,
      client_type: selectedClient.type,
      race_date: raceDate,
      race_time: raceTime,
      racecourse: racecourse.trim(),
      horse_name: horseName.trim(),
      race_name: raceName.trim(),
      race_number: raceNumber ? Number(raceNumber) : null,
      source_url: sourceUrl.trim() || undefined,
      raw_data: { provider: "manual" },
    });
  };

  if (activeClients.length === 0) {
    return (
      <div className="editorial-card-padded">
        <p className="editorial-eyebrow text-gold">No active clients</p>
        <p className="mt-2 text-sm text-editorial">
          Add or activate at least one client before adding races manually.
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="mt-4 text-xs text-gold hover:text-bone transition"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="editorial-card-padded flex flex-col gap-5"
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="editorial-eyebrow">Manual race entry</span>
          <span className="text-sm text-editorial">
            Add a race that automatic providers did not return.
          </span>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs text-editorial hover:text-bone transition"
        >
          Cancel
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="editorial-eyebrow">Client *</label>
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            required
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          >
            {activeClients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.type})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="editorial-eyebrow">Race date *</label>
          <input
            type="date"
            value={raceDate}
            onChange={(e) => setRaceDate(e.target.value)}
            required
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="editorial-eyebrow">Race time *</label>
          <input
            type="time"
            value={raceTime}
            onChange={(e) => setRaceTime(e.target.value)}
            required
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="editorial-eyebrow">Racecourse *</label>
          <input
            type="text"
            value={racecourse}
            onChange={(e) => setRacecourse(e.target.value)}
            required
            placeholder="e.g. Newmarket"
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="editorial-eyebrow">Race number</label>
          <input
            type="number"
            min={1}
            max={20}
            value={raceNumber}
            onChange={(e) => setRaceNumber(e.target.value)}
            placeholder="Optional"
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="editorial-eyebrow">Horse name *</label>
          <input
            type="text"
            value={horseName}
            onChange={(e) => setHorseName(e.target.value)}
            required
            placeholder="e.g. Stormbringer"
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="editorial-eyebrow">Race name *</label>
          <input
            type="text"
            value={raceName}
            onChange={(e) => setRaceName(e.target.value)}
            required
            placeholder="e.g. Group 1 Cup"
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="editorial-eyebrow">Source URL (optional)</label>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://..."
            className="rounded-sm border border-bone/10 bg-bone/5 px-3 py-2 text-sm text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-sm border border-gold bg-gold/10 px-5 py-2.5 text-sm font-light text-gold hover:bg-gold/20 hover:text-bone transition"
        >
          Add race
        </button>
      </div>
    </form>
  );
}
