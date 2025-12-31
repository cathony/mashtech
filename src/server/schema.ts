import { createId } from "@paralleldrive/cuid2";

import {
	integer,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
	id: varchar("id", { length: 128 })
		.primaryKey()
		.$defaultFn(() => createId()),
	name: varchar("name", { length: 350 }).notNull(),
	slug: varchar("slug", { length: 350 }).notNull().unique(),
	description: text("description").notNull(),
	price: integer("price").notNull(),
	image: text("image").notNull(),
	categoryId: varchar("category_id", { length: 128 })
		.notNull()
		.references(() => categories.id, { onDelete: "cascade" }),
	link: text("link"),
	moreDetails: text("more_details"),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at")
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
});

export const categories = pgTable("categories", {
	id: varchar("id", { length: 128 })
		.primaryKey()
		.$defaultFn(() => createId()),
	name: varchar("name", { length: 150 }).notNull(),
	slug: varchar("slug", { length: 150 }).notNull().unique(),
	description: text("description"),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
