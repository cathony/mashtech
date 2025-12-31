import { motion } from "framer-motion";
import type { JSX } from "react";

export default function BreadcrumbNav({
	icon,
	title,
	image,
	description,
	isServicePage = false,
}: {
	title: string;
	image?: string;
	icon?: JSX.Element;
	description: string;
	isServicePage?: boolean;
}) {
	return (
		<>
			{isServicePage ? (
				<div className="relative overflow-hidden bg-indigo-700 text-white py-16 md:py-24">
					<div
						className="absolute inset-0 bg-cover bg-center opacity-20"
						style={{
							backgroundImage: `url(${image})`,
						}}
					></div>

					<div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-blue-400/10 backdrop-blur-xl"></div>
					<div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-400/10 backdrop-blur-xl"></div>
					<div className="container mx-auto px-4 relative z-10">
						<div className="flex flex-col items-center text-center">
							<motion.div
								initial={{
									opacity: 0,
									y: -20,
								}}
								animate={{
									opacity: 1,
									y: 0,
								}}
								transition={{
									duration: 0.5,
								}}
								className="bg-white/20 backdrop-blur-md rounded-full p-5 mb-6"
							>
								{icon}
							</motion.div>
							<motion.h1
								initial={{
									opacity: 0,
									y: 20,
								}}
								animate={{
									opacity: 1,
									y: 0,
								}}
								transition={{
									duration: 0.5,
									delay: 0.1,
								}}
								className="text-4xl md:text-5xl font-bold mb-6"
							>
								{title}
							</motion.h1>
							<motion.p
								initial={{
									opacity: 0,
									y: 20,
								}}
								animate={{
									opacity: 1,
									y: 0,
								}}
								transition={{
									duration: 0.5,
									delay: 0.2,
								}}
								className="text-xl text-blue-100 max-w-3xl"
							>
								{description}
							</motion.p>
						</div>
					</div>
				</div>
			) : (
				<section className="relative overflow-hidden bg-indigo-700 text-white py-16 md:py-24">
					<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092921461-eab10342863d?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20"></div>

					<div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-blue-400/10 backdrop-blur-xl"></div>
					<div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-400/10 backdrop-blur-xl"></div>
					<div className="container mx-auto px-4 relative z-10 text-center">
						<motion.h1
							initial={{
								opacity: 0,
								y: 20,
							}}
							animate={{
								opacity: 1,
								y: 0,
							}}
							transition={{
								duration: 0.6,
							}}
							className="text-4xl md:text-5xl font-bold mb-6"
						>
							{title}
						</motion.h1>
						<motion.p
							initial={{
								opacity: 0,
								y: 20,
							}}
							animate={{
								opacity: 1,
								y: 0,
							}}
							transition={{
								duration: 0.6,
								delay: 0.2,
							}}
							className="text-xl text-blue-100 max-w-3xl mx-auto"
						>
							{description}
						</motion.p>
					</div>
				</section>
			)}
		</>
	);
}
