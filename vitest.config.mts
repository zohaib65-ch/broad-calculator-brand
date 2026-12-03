import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, ".") },
  },
  test: {
    environment: "node",
    // Fixed timezone so date/DST tests are deterministic (US DST: Mar 8 and Nov 1, 2026).
    env: { TZ: "America/New_York" },
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**"],
  },
});
