import { DataProvider, ProviderId } from "./data-provider";
import { mockDataProvider } from "./mock-provider";
import { manualEntryProvider } from "./manual-provider";
import { racingPostProvider } from "./racing-post-provider";

export const PROVIDERS: DataProvider[] = [
  mockDataProvider,
  manualEntryProvider,
  racingPostProvider,
];

export function getProvider(id: ProviderId): DataProvider {
  const provider = PROVIDERS.find((p) => p.id === id);
  if (!provider) return mockDataProvider;
  return provider;
}

export type { DataProvider, ProviderId, DateRange, DataProviderResult } from "./data-provider";
