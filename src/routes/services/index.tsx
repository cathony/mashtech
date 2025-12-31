import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";
import { services } from "@/data";

export const Route = createFileRoute("/services/")({
	component: RouteComponent,
});

function RouteComponent() {
	const serviceId = useId();
	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				title="Our Professional Services"
				description="We offer a wide range of repair services for all your electronic
            devices with guaranteed quality and customer satisfaction."
			/>
			<section className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-20">
				{services.map((service, index) => (
					<motion.div
						key={`service-${serviceId}`}
						initial={{
							opacity: 0,
							y: 20,
						}}
						whileInView={{
							opacity: 1,
							y: 0,
						}}
						viewport={{
							once: true,
						}}
						transition={{
							duration: 0.5,
							delay: 0.1 * index,
						}}
						className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow"
					>
						<div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mb-6">
							{service.icon}
						</div>
						<h3 className="text-xl font-bold mb-3 text-gray-900">
							{service.title}
						</h3>
						<p className="text-gray-600 mb-4">{service.description}</p>
						<Link
							to={service.link}
							className="text-blue-600 font-medium hover:text-blue-800 transition-colors inline-flex items-center"
						>
							Learn more
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-4 w-4 ml-1"
								viewBox="0 0 20 20"
								fill="currentColor"
							>
								<title>Arrow right</title>
								<path
									fillRule="evenodd"
									d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
									clipRule="evenodd"
								/>
							</svg>
						</Link>
					</motion.div>
				))}
			</section>
		</div>
	);
}
