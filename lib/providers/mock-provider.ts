import { Client } from "../types";
import { dateRange } from "../date-helpers";
import {
  DataProvider,
  DataProviderResult,
  DateRange,
} from "./data-provider";

const RACECOURSES = [
  "Newmarket",
  "Royal Ascot",
  "Goodwood",
  "York",
  "Cheltenham",
  "Curragh",
  "Leopardstown",
  "Epsom Downs",
  "Doncaster",
];

const RACE_NAMES = [
  "Listed Stakes",
  "Group 3 Handicap",
  "Maiden Stakes",
  "Group 1 Cup",
  "Conditions Race",
  "Class 2 Stakes",
  "Selling Stakes",
  "Pattern Race",
];

const HORSE_NAMES = [
  "Stormbringer",
  "Golden Aura",
  "Northern Star",
  "Velvet Raven",
  "Crimson Tide",
  "Silver Comet",
  "Wild Heart",
  "Distant Echo",
  "Midnight Sonata",
  "Atlas Reborn",
  "Quiet Storm",
  "Iron Crown",
];

function pseudoRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const mockDataProvider: DataProvider = {
  id: "mock",
  label: "Mock data",
  description:
    "Synthetic race data for development and testing. Generates a realistic-looking schedule for active clients in the selected date range.",
  isAutomatic: true,
  isAvailable: true,

  async search({
    range,
    clients,
  }: {
    range: DateRange;
    clients: Client[];
  }): Promise<DataProviderResult> {
    const activeClients = clients.filter((c) => c.status === "active");
    const warnings: string[] = [];

    if (activeClients.length === 0) {
      warnings.push(
        "No active clients on the roster. Add or activate clients before searching for races."
      );
      return { candidates: [], warnings };
    }

    const dates = dateRange(range.start, range.end);
    const candidates: DataProviderResult["candidates"] = [];

    for (const dateIso of dates) {
      for (const client of activeClients) {
        const rng = pseudoRandom(`${dateIso}-${client.id}`);
        if (rng() > 0.55) continue;

        const racecourse =
          RACECOURSES[Math.floor(rng() * RACECOURSES.length)];
        const raceName =
          RACE_NAMES[Math.floor(rng() * RACE_NAMES.length)];
        const horseName =
          HORSE_NAMES[Math.floor(rng() * HORSE_NAMES.length)];

        const hour = 13 + Math.floor(rng() * 6);
        const minute = Math.floor(rng() * 12) * 5;
        const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

        candidates.push({
          client_id: client.id,
          client_type: client.type,
          race_date: dateIso,
          race_time: time,
          racecourse,
          horse_name: horseName,
          race_name: raceName,
          race_number: 1 + Math.floor(rng() * 8),
          source_url: undefined,
          raw_data: { provider: "mock" },
        });
      }
    }

    if (candidates.length === 0) {
      warnings.push(
        "No mock races generated for this range. Try a wider window."
      );
    }

    await new Promise((r) => setTimeout(r, 250));

    return { candidates, warnings };
  },
};
