import { createServerOnlyFn } from "@tanstack/react-start";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/server/schema";

const globalForDb = globalThis as unknown as {
	db?: ReturnType<typeof drizzle>;
	client?: ReturnType<typeof postgres>;
};

const client =
	globalForDb.client ??
	postgres(process.env.DATABASE_URL as string, {
		max: 1,
	});

if (process.env.NODE_ENV !== "production") {
	globalForDb.client = client;
}

const dbInit =
	globalForDb.db ??
	drizzle(client, {
		schema,
		casing: "snake_case",
	});

if (process.env.NODE_ENV !== "production") {
	globalForDb.db = dbInit;
}

export const getDatabase = createServerOnlyFn(() => {
	return dbInit;
});

export const db = getDatabase();
