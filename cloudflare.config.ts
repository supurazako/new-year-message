import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "new-year-message",
    compatibilityDate: "2026-12-31",
    observability: {
      enabled: true,
    },
    workersDev: false,
    domains: ["new-year.supurazako.com"],
  },
});
