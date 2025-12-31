import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Product } from "@/server/schema";
import { formatToUGX } from "@/utils/helpers";

type ProductCardProps = Product & {
	categoryName: string | null;
	categorySlug: string | null;
};

export const ProductCard = ({ product }: { product: ProductCardProps }) => {
	return (
		<motion.div
			whileHover={{
				scale: 1.03,
			}}
			transition={{
				type: "spring",
				stiffness: 300,
			}}
			className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
		>
			<Link
				to="/products/$slug"
				params={{ slug: product.slug }}
				className="block"
			>
				<div className="relative min-h-48 overflow-hidden">
					<img
						src={product.image}
						alt={product.name}
						className="w-full aspect-3/2 bg-gray-100 object-cover transition-transform duration-500 hover:scale-105"
					/>
					<div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-blue-600 font-bold px-2 py-1 rounded-md text-sm">
						{formatToUGX(product.price)}
					</div>
				</div>
			</Link>
			<div className="p-4">
				<Link
					to="/products/$slug"
					params={{ slug: product.slug }}
					className="block"
				>
					<h3 className="font-medium text-lg text-gray-800 mb-1 hover:text-blue-600 transition-colors truncate">
						{product.name}
					</h3>
				</Link>
				<p className="text-gray-500 text-sm mb-4 line-clamp-2">
					{product.description}
				</p>
				<div className="flex justify-between items-center">
					<span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
						{product.categoryName
							? product.categoryName === "Refurbished Devices"
								? "UK Used Devices"
								: product.categoryName
							: ""}
					</span>
				</div>
			</div>
		</motion.div>
	);
};
