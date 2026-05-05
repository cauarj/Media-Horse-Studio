export type ClientType = "jockey" | "trainer" | "owner";
export type ClientStatus = "active" | "paused";

export interface Client {
  id: string;
  type: ClientType;
  name: string;
  display_name: string;
  instagram?: string;
  racing_post_url?: string;
  country?: string;
  notes?: string;
  status: ClientStatus;
  created_at: Date;
  updated_at: Date;
}

export type ClientFormData = Omit<
  Client,
  "id" | "created_at" | "updated_at"
>;

export type ImageType =
  | "portrait"
  | "racing_action"
  | "podium"
  | "lifestyle"
  | "horse"
  | "silks"
  | "other";

export type UsageStatus =
  | "available"
  | "queued"
  | "used"
  | "archived"
  | "rejected";

export type Priority = "high" | "medium" | "low";

export interface ClientMedia {
  id: string;
  client_id: string;
  file_path: string;
  original_filename: string;
  image_type: ImageType;
  usage_status: UsageStatus;
  priority: Priority;
  notes?: string;
  is_preferred?: boolean;
  uploaded_at: Date | string;
  last_used_at?: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

export type ClientMediaUpdate = Partial<
  Pick<
    ClientMedia,
    "image_type" | "usage_status" | "priority" | "notes" | "is_preferred"
  >
>;

export type RaceStatus =
  | "found"
  | "needs_review"
  | "approved"
  | "generated"
  | "skipped";

export interface Race {
  id: string;
  client_id: string;
  client_type: ClientType;
  race_date: string;
  race_time: string;
  racecourse: string;
  horse_name: string;
  race_name: string;
  race_number?: number | null;
  source_url?: string;
  status: RaceStatus;
  raw_data?: Record<string, unknown> | null;
  created_at: Date | string;
  updated_at: Date | string;
}

export type RaceCandidate = Omit<
  Race,
  "id" | "status" | "created_at" | "updated_at"
>;

export type RaceUpdate = Partial<
  Pick<
    Race,
    | "client_id"
    | "client_type"
    | "race_date"
    | "race_time"
    | "racecourse"
    | "horse_name"
    | "race_name"
    | "race_number"
    | "source_url"
    | "status"
  >
>;
