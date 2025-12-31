import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { z } from "zod";
import { ProductCard } from "@/components/ProductCard";
import { useTRPC } from "@/integrations/trpc/react";

const productSearchSchema = z.object({
	limit: z.number().optional(),
	offset: z.number().optional(),
	q: z.string().optional(),
	sortBy: z.enum(["createdAt", "name", "price"]).optional(),
	sortDir: z.enum(["asc", "desc"]).optional().catch("desc"),
});

export const Route = createFileRoute("/products/")({
	component: RouteComponent,
	validateSearch: (search) => productSearchSchema.parse(search),
	loaderDeps: ({ search }) => ({
		limit: search.limit,
		offset: search.offset,
		q: search.q,
		sortBy: search.sortBy,
		sortDir: search.sortDir,
	}),
	loader: async ({ context, deps }) => {
		await context.queryClient.prefetchQuery(
			context.trpc.products.list.queryOptions({
				limit: deps.limit,
				offset: deps.offset,
				sortBy: deps.sortBy,
				sortDir: deps.sortDir,
				search: deps.q,
			}),
		);
	},
});

function RouteComponent() {
	const trpc = useTRPC();
	const navigate = useNavigate();
	const searchParams = Route.useSearch();

	const [searchTerm, setSearchTerm] = useState(searchParams.q || "");
	const [debouncedSearch] = useDebounce(searchTerm, 1500);

  const paginationState = {
    page: searchParams.offset ?? 0,
    limit: searchParams.limit ?? 12,
  }

	useEffect(() => {
		navigate({
			to: "/products",
			search: {
				...searchParams,
				q: debouncedSearch || "",
			},
		});
	}, [debouncedSearch, navigate, searchParams]);

	const { data, isLoading } = useQuery(
		trpc.products.list.queryOptions({
			search: searchParams.q,
			limit: searchParams.limit,
			offset: searchParams.offset,
			sortBy: searchParams.sortBy,
			sortDir: searchParams.sortDir,
		}),
	);

	if (isLoading || data === undefined) return <div>Loading...</div>;

	const filteredProducts = data.items;

	return (
		<div className="bg-purple-50 min-h-screen py-12">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="text-center max-w-3xl mx-auto mb-12"
				>
					<h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
						Shop Our Products
					</h1>
					<p className="text-gray-600 text-lg mb-8">
						Browse our selection of high-quality phone accessories and repair
						tools.
					</p>
					<div className="relative mb-8">
						<SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
						<input
							type="text"
							placeholder="Search products..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
						/>
					</div>
					{/* <div className="flex flex-wrap justify-center gap-2 mb-8">
						{categories.map((category, index) => (
							<button
								key={index}
								type="button"
								onClick={() => setSelectedCategory(category)}
								className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
									selectedCategory === category
										? "bg-blue-600 text-white"
										: "bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-gray-100"
								}`}
							>
								{category}
							</button>
						))}
					</div> */}
				</motion.div>

				{filteredProducts.length === 0 ? (
					<div className="text-center py-16">
						<p className="text-gray-500 text-xl">
							No products found matching your search.
						</p>
						<button
							type="button"
							onClick={() => {
								navigate({
									to: "/products",
								});
							}}
							className="mt-4 text-blue-600 font-medium hover:underline"
						>
							Clear filters
						</button>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
						{filteredProducts.map((product, index) => (
							<motion.div
								key={product.slug}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.1 * (index % 3) }}
							>
								<ProductCard product={product} />
							</motion.div>
						))}
					</div>
				)}
				{data.items.length > 0 && data.total > paginationState.limit && (
					<div className="mt-8 flex justify-center gap-4">
						<button
							type="button"
							disabled={paginationState.page + 1 === 1}
							onClick={() =>
								navigate({
									to: "/products",
									search: {
										...searchParams,
										offset: Number(paginationState.limit) - 1,
									},
								})
							}
							className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
						>
							Previous
						</button>
						<button
							type="button"
							disabled={
								(paginationState.page + 1) * paginationState.limit >= data.total
							}
							onClick={() =>
								navigate({
									to: "/products",
									search: {
										...searchParams,
										offset: Number(paginationState.page) + 1,
									},
								})
							}
							className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
						>
							Next
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
