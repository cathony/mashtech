import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeftIcon, StarIcon } from "lucide-react";
// import { useId } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useTRPC } from "@/integrations/trpc/react";
import { formatToUGX } from "@/utils/helpers";

export const Route = createFileRoute("/products/$slug")({
	component: RouteComponent,
	loader: async ({ context, params }) => {
		await context.queryClient.prefetchQuery(
			context.trpc.products.details.queryOptions(params.slug),
		);
	},
});

function RouteComponent() {
	// key={`star-${ratingsId}-${n}`}
	const trpc = useTRPC();
	// const ratingsId = useId();
	const { slug } = Route.useParams();

	const { data, isLoading } = useQuery(
		trpc.products.details.queryOptions(slug),
	);
	const { data: similarProducts } = useQuery(
		trpc.products.list.queryOptions({
			limit: 3,
		}),
	);

	if (isLoading || data === undefined) return <div>Loading...</div>;
	if (!data || data === null) {
		throw notFound();
	}

	const product = data;

	return (
		<div className="bg-purple-50 py-12">
			<div className="container min-h-screen px-4">
				<Link
					to="/products"
					className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors mb-8"
				>
					<ArrowLeftIcon className="h-4 w-4 mr-2" />
					Back to Products
				</Link>
				<div className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-gray-100">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<motion.div
							initial={{
								opacity: 0,
								x: -20,
							}}
							animate={{
								opacity: 1,
								x: 0,
							}}
							transition={{
								duration: 0.6,
							}}
							className="p-6 md:p-8"
						>
							<div className="bg-blue-500 rounded-lg overflow-hidden">
								<img
									src={product.image}
									alt={product.name}
									className="w-full aspect-square object-cover"
								/>
							</div>
						</motion.div>
						<motion.div
							initial={{
								opacity: 0,
								x: 20,
							}}
							animate={{
								opacity: 1,
								x: 0,
							}}
							transition={{
								duration: 0.6,
							}}
							className="p-6 md:p-8"
						>
							<span className="bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full">
								{product.categoryName
							? product.categoryName === "Refurbished Devices"
								? "UK Used Devices"
								: product.categoryName
							: ""}
							</span>
							<h1 className="text-3xl font-bold text-gray-900 mt-4 mb-2">
								{product.name}
							</h1>
							<div className="flex items-center mb-4">
								<div className="flex text-yellow-400">
									{[1, 2, 3, 4, 5].map((n) => (
										<StarIcon key={n} className="h-5 w-5 fill-current" />
									))}
								</div>
							</div>
							<p className="text-gray-600 mb-6">{product.description}</p>
							<div className="text-3xl font-bold text-gray-900 mb-6">
								{formatToUGX(product.price)}
							</div>

							<div className="flex gap-3">
								<a
									href={product.moreDetails || "http://wa.me/256751621506"}
									rel="noopener noreferrer"
									target="_blank"
									className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
								>
									MORE DETAILS
								</a>
								<a
									href={product.link || "http://wa.me/256751621506"}
									rel="noopener noreferrer"
									target="_blank"
									className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
								>
									SHOP NOW
								</a>
							</div>
						</motion.div>
					</div>
				</div>

				{similarProducts !== undefined && similarProducts.items.length > 0 && (
					<div className="mt-16">
						<h2 className="text-2xl font-bold mb-6">Related Products</h2>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
							{similarProducts.items.map((p) => (
								<ProductCard key={p.id} product={p} />
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
