import {
  DataProvider,
  DataProviderResult,
} from "./data-provider";

export const racingPostProvider: DataProvider = {
  id: "racing-post",
  label: "Racing Post",
  description:
    "Placeholder for future Racing Post integration. Real scraping is not implemented in this version. Some racing data providers may restrict automated scraping or commercial reuse.",
  isAutomatic: true,
  isAvailable: false,

  async search(): Promise<DataProviderResult> {
    return {
      candidates: [],
      warnings: [
        "Racing Post provider is a placeholder. Real integration is intentionally deferred until later phases. No scraping is performed.",
      ],
    };
  },
};
