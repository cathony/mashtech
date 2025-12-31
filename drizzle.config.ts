import "dotenv/config";
import type { Config } from "drizzle-kit";

export default {
  strict: true,
  verbose: true,
  breakpoints: true,
  casing: "snake_case",
  dialect: "postgresql",
  out: "./src/server/drizzle",
  schema: "./src/server/schema.ts",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;