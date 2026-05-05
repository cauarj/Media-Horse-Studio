import {
  DataProvider,
  DataProviderResult,
} from "./data-provider";

export const manualEntryProvider: DataProvider = {
  id: "manual",
  label: "Manual entry",
  description:
    "Skip automatic search and add race data manually. Use this when automatic providers fail or for races outside their coverage.",
  isAutomatic: false,
  isAvailable: true,

  async search(): Promise<DataProviderResult> {
    return {
      candidates: [],
      warnings: [
        "Manual entry provider does not return automatic results. Use the manual race form to add races one by one.",
      ],
    };
  },
};
