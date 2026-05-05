import { ImageType, Priority, UsageStatus } from "./types";

export const IMAGE_TYPES: { value: ImageType; label: string }[] = [
  { value: "portrait", label: "Portrait" },
  { value: "racing_action", label: "Racing action" },
  { value: "podium", label: "Podium" },
  { value: "lifestyle", label: "Lifestyle" },
  { value: "horse", label: "Horse" },
  { value: "silks", label: "Silks" },
  { value: "other", label: "Other" },
];

export const USAGE_STATUSES: { value: UsageStatus; label: string }[] = [
  { value: "available", label: "Available" },
  { value: "queued", label: "Queued" },
  { value: "used", label: "Used" },
  { value: "archived", label: "Archived" },
  { value: "rejected", label: "Rejected" },
];

export const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const IMAGE_TYPE_LABELS: Record<ImageType, string> = {
  portrait: "Portrait",
  racing_action: "Racing action",
  podium: "Podium",
  lifestyle: "Lifestyle",
  horse: "Horse",
  silks: "Silks",
  other: "Other",
};

export const USAGE_STATUS_LABELS: Record<UsageStatus, string> = {
  available: "Available",
  queued: "Queued",
  used: "Used",
  archived: "Archived",
  rejected: "Rejected",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const MAX_IMAGE_SIZE_MB = 2;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
