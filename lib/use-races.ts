"use client";

import { useCallback, useEffect, useState } from "react";
import { Race, RaceCandidate, RaceUpdate } from "./types";

const STORAGE_KEY = "media-horse-races";

function readAll(): Race[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored) as Race[];
  } catch {
    return [];
  }
}

function writeAll(
  races: Race[]
): { ok: true } | { ok: false; error: string } {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(races));
    return { ok: true };
  } catch (e) {
    const isQuota =
      e instanceof DOMException &&
      (e.code === 22 ||
        e.code === 1014 ||
        e.name === "QuotaExceededError" ||
        e.name === "NS_ERROR_DOM_QUOTA_REACHED");
    return {
      ok: false,
      error: isQuota
        ? "Browser storage is full. Skip or archive races before saving more."
        : "Could not save races. Please try again.",
    };
  }
}

function sameRace(a: Race, b: RaceCandidate | Race): boolean {
  return (
    a.client_id === b.client_id &&
    a.race_date === b.race_date &&
    a.race_time === b.race_time &&
    a.racecourse === b.racecourse
  );
}

function makeId(): string {
  return `race-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useRaces() {
  const [races, setRaces] = useState<Race[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setRaces(readAll());
    setIsLoaded(true);
  }, []);

  const persist = useCallback((next: Race[]) => {
    const result = writeAll(next);
    if (!result.ok) {
      setError(result.error);
      return false;
    }
    setError(null);
    setRaces(next);
    return true;
  }, []);

  const addCandidates = useCallback(
    (candidates: RaceCandidate[]): { added: number; duplicates: number } => {
      const current = readAll();
      const now = new Date();
      let added = 0;
      let duplicates = 0;

      const next = [...current];
      for (const cand of candidates) {
        if (current.some((r) => sameRace(r, cand))) {
          duplicates++;
          continue;
        }
        next.push({
          ...cand,
          id: makeId(),
          status: "found",
          created_at: now,
          updated_at: now,
        });
        added++;
      }

      persist(next);
      return { added, duplicates };
    },
    [persist]
  );

  const addManualRace = useCallback(
    (data: RaceCandidate): Race | null => {
      const current = readAll();
      if (current.some((r) => sameRace(r, data))) {
        setError(
          "A race with the same client, date, time and racecourse already exists."
        );
        return null;
      }
      const now = new Date();
      const newRace: Race = {
        ...data,
        id: makeId(),
        status: "found",
        created_at: now,
        updated_at: now,
      };
      const ok = persist([...current, newRace]);
      return ok ? newRace : null;
    },
    [persist]
  );

  const updateRace = useCallback(
    (id: string, patch: RaceUpdate) => {
      const current = readAll();
      const next = current.map((r) =>
        r.id === id ? { ...r, ...patch, updated_at: new Date() } : r
      );
      return persist(next);
    },
    [persist]
  );

  const deleteRace = useCallback(
    (id: string) => {
      const current = readAll();
      return persist(current.filter((r) => r.id !== id));
    },
    [persist]
  );

  const dismissError = useCallback(() => setError(null), []);

  return {
    races,
    isLoaded,
    error,
    addCandidates,
    addManualRace,
    updateRace,
    deleteRace,
    dismissError,
  };
}
