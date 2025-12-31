import type { TRPCRouterRecord } from "@trpc/server";
import { and, asc, desc, eq, gte, ilike, lte, sql } from "drizzle-orm";
import nodemailer from "nodemailer";
import { z } from "zod";
import { bookARepairEmailTemplate } from "@/components/emails/contact-us";
import { db } from "@/server/db";
import { categories, products } from "@/server/schema";
import { createTRPCRouter, publicProcedure } from "./init";

const productListInput = z.object({
	limit: z.number().min(1).max(100).default(10),
	offset: z.number().min(0).default(0),
	sortBy: z.enum(["name", "price", "createdAt"]).default("createdAt"),
	sortDir: z.enum(["asc", "desc"]).default("desc"),
	filter: z
		.object({
			name: z.string().optional(),
			category: z.string().optional(),
			priceMin: z.number().optional(),
			priceMax: z.number().optional(),
		})
		.optional(),
	search: z.string().optional(),
});

const contactFormInput = z.object({
	name: z.string(),
	email: z.string(),
	phone: z.string(),
	deviceType: z.string(),
	issueType: z.array(z.string()),
	details: z.string().optional(),
	date: z.string(),
	time: z.string(),
});

const productsRouter = {
	list: publicProcedure.input(productListInput).query(async ({ input }) => {
		const { limit, offset, sortBy, sortDir, filter, search } = input;

		const whereClauses = [];

		if (search) {
			// Search in name or description (case-insensitive)
			whereClauses.push(
				ilike(products.name, `%${search}%`),
				// optionally: ilike(products.description, `%${search}%`)
			);
		}

		if (filter?.name) {
			// Filters
			whereClauses.push(ilike(products.name, `%${filter.name}%`));
		}
		if (filter?.priceMin !== undefined) {
			whereClauses.push(gte(products.price, filter.priceMin));
		}
		if (filter?.priceMax !== undefined) {
			whereClauses.push(lte(products.price, filter.priceMax));
		}

		// Sorting logic
		const sortColumnMap = {
			name: products.name,
			price: products.price,
			createdAt: products.createdAt,
		};

		const orderByClause =
			sortDir === "asc"
				? asc(sortColumnMap[sortBy])
				: desc(sortColumnMap[sortBy]);

		const items = await db
			.select({
				id: products.id,
				name: products.name,
				slug: products.slug,
				description: products.description,
				price: products.price,
				image: products.image,
				link: products.link,
				moreDetails: products.moreDetails,
				createdAt: products.createdAt,
				updatedAt: products.updatedAt,
				categoryId: products.categoryId,
				categoryName: categories.name,
				categorySlug: categories.slug,
			})
			.from(products)
			.leftJoin(categories, eq(products.categoryId, categories.id))
			.where(whereClauses.length > 0 ? and(...whereClauses) : undefined)
			.orderBy(orderByClause)
			.limit(limit)
			.offset(offset);

		// Query total count
		const [{ count }] = await db
			.select({ count: sql<number>`count(*)` })
			.from(products);

		return {
			items,
			total: Number(count),
		};
	}),

	details: publicProcedure.input(z.string()).query(async ({ input }) => {
		const result = await db
			.select({
				id: products.id,
				name: products.name,
				slug: products.slug,
				description: products.description,
				price: products.price,
				image: products.image,
				link: products.link,
				moreDetails: products.moreDetails,
				createdAt: products.createdAt,
				updatedAt: products.updatedAt,
				categoryId: products.categoryId,
				categoryName: categories.name,
				categorySlug: categories.slug,
			})
			.from(products)
			.leftJoin(categories, eq(products.categoryId, categories.id))
			.where(eq(products.slug, input))
			.limit(1);

		return result[0] ?? null;
	}),
} satisfies TRPCRouterRecord;

const sendMailRouter = {
	contact: publicProcedure
		.input(contactFormInput)
		.mutation(async ({ input }) => {
			try {
				const issueTypes: string[] = Array.isArray(input.issueType)
					? input.issueType
					: input.issueType
						? [input.issueType as string]
						: [];

				const payload = {
					name: String(input.name || "—"),
					email: String(input.email || "—"),
					phone: String(input.phone || "—"),
					deviceType: String(input.deviceType || "—"),
					issueType: issueTypes.join(", "),
					description: String(input.details || "—"),
					date: String(input.date || "—"),
					time: String(input.time || "—"),
				};

				const transporter = nodemailer.createTransport({
					service: "gmail",
					auth: {
						user: process.env.EMAIL_USER,
						pass: process.env.EMAIL_PASS,
					},
				});

				const mailOptions = {
					from: `"${input.name}" <${input.email}>`,
					to: `"Skills & Tech Service Center" <${
						process.env.EMAIL_USER || "raymonjohns@gmail.com"
					}>`,
					subject: `New Repair Booking Request for ${payload.deviceType} incoming. Requested by ${payload.name}`,
					html: bookARepairEmailTemplate(payload),
					text: bookARepairEmailTemplate(payload),
					replyTo: `"${input.name}" <${input.email}>`,
				};

				await transporter.sendMail(mailOptions);

				return {
					success: true,
					error: null,
				};
			} catch (error) {
				return {
					success: true,
					error: (error as Error).message,
				};
			}
		}),
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
	products: productsRouter,
	sendMail: sendMailRouter,
});
export type TRPCRouter = typeof trpcRouter;
