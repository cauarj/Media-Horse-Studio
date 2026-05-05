import { RaceStatus } from "./types";

export const RACE_STATUS_LABELS: Record<RaceStatus, string> = {
  found: "Found",
  needs_review: "Needs review",
  approved: "Approved",
  generated: "Generated",
  skipped: "Skipped",
};

export const RACE_STATUS_OPTIONS: { value: RaceStatus; label: string }[] = [
  { value: "found", label: "Found" },
  { value: "needs_review", label: "Needs review" },
  { value: "approved", label: "Approved" },
  { value: "skipped", label: "Skipped" },
];
