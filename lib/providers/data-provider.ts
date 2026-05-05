import { Client, RaceCandidate } from "../types";

export type DateRange = {
  start: string;
  end: string;
};

export type ProviderId = "mock" | "manual" | "racing-post";

export type DataProviderResult = {
  candidates: RaceCandidate[];
  warnings: string[];
};

export interface DataProvider {
  id: ProviderId;
  label: string;
  description: string;
  isAutomatic: boolean;
  isAvailable: boolean;
  search(input: {
    range: DateRange;
    clients: Client[];
  }): Promise<DataProviderResult>;
}
