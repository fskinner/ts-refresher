import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["drills/**/*.test.ts", "hidden/**/*.test.ts"],
  },
});
