import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
	ArrowRightIcon,
	CheckCircleIcon,
	CheckIcon,
	StarIcon,
} from "lucide-react";
import { useId } from "react";
import { services, testimonials } from "@/data";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	const ratingId = useId();
	const servicesId = useId();
	const testimoialId = useId();

	return (
		<>
			<section className="relative bg-indigo-700 text-white">
				<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588702547919-26089e690ecc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-10"></div>

				<div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-blue-400/10 backdrop-blur-xl"></div>
				<div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-400/10 backdrop-blur-xl"></div>
				<div className="relative container px-4 py-15 md:py-20 z-10">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
						<motion.div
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
							className="text-center md:text-left"
						>
							<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
								Services for All Your Device Needs
							</h1>
							<p className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg mx-auto md:mx-0">
								All in one solution to phone repair services ,Laptop & desktop
								services and quality accessories for all your device needs.
							</p>
							<div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mb-8">
								<Link
									to="/services"
									className="bg-white text-blue-700 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
								>
									Our Services
								</Link>
								<Link
									to="/products"
									className="bg-transparent border border-white text-white font-medium px-6 py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center"
								>
									Shop Now <ArrowRightIcon className="ml-2 h-4 w-4" />
								</Link>
							</div>
							<div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
								<div className="flex items-center">
									<CheckCircleIcon className="h-5 w-5 text-blue-300 mr-2" />
									<span>Same-day repairs</span>
								</div>
								<div className="flex items-center">
									<CheckCircleIcon className="h-5 w-5 text-blue-300 mr-2" />
									<span>Free diagnostics</span>
								</div>
							</div>
						</motion.div>
						<motion.div
							initial={{
								opacity: 0,
								scale: 0.9,
							}}
							animate={{
								opacity: 1,
								scale: 1,
							}}
							transition={{
								duration: 0.6,
								delay: 0.2,
							}}
							className="relative"
						>
							<div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/20 relative z-10">
								<img
									src="/images/hero.png"
									alt="Phone repair specialist"
									className="w-full h-auto rounded-lg shadow-lg"
								/>
								<div className="absolute -bottom-4 right-0 sm:-right-4 bg-white/20 backdrop-blur-lg p-4 rounded-lg border border-white/20 shadow-lg">
									<div className="text-xl font-bold">40+</div>
									<div className="text-sm">
										Devices repaired on monthly basis
									</div>
								</div>
							</div>

							<div className="absolute -top-6 -left-6 bg-purple-400/20 backdrop-blur-lg p-4 rounded-lg border border-white/20 shadow-lg w-32 h-32 flex items-center justify-center">
								<img
									src="https://images.unsplash.com/photo-1546054454-aa26e2b734c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
									alt="Phone part"
									className="w-20 h-20 object-contain"
								/>
							</div>
						</motion.div>
					</div>
				</div>
			</section>

			<section className="py-20 bg-gray-50">
				<div className="container mx-auto px-4">
					<div className="text-center max-w-3xl mx-auto mb-16">
						<motion.h2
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
							}}
							className="text-3xl md:text-4xl font-bold mb-4 text-gray-900"
						>
							Our Professional Services
						</motion.h2>
						<motion.p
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
								delay: 0.1,
							}}
							className="text-gray-600 text-lg"
						>
							We offer a wide range of repair services for all your electronic
							devices with guaranteed quality and customer satisfaction.
							<p className="pb-2"></p>
							<img src="/images/landscape.png" alt="tech" className="rounded-xl"/>
						</motion.p>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{services.slice(0, 6).map((service, index) => (
							<motion.div
								key={`service-${servicesId}`}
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
									to={service.link || "/"}
									className="text-blue-600 font-medium hover:text-blue-800 transition-colors inline-flex items-center"
								>
									Learn more
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-4 w-4 ml-1"
										viewBox="0 0 20 20"
										fill="currentColor"
									>
										<title>learn more</title>
										<path
											fillRule="evenodd"
											d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
											clipRule="evenodd"
										/>
									</svg>
								</Link>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<section className="relative py-20 container px-4 overflow-hidden">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<motion.div
						initial={{
							opacity: 0,
							x: -30,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						viewport={{
							once: true,
						}}
						transition={{
							duration: 0.6,
						}}
					>
						<div className="relative">
							<div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden">
								<img
									src="https://images.unsplash.com/photo-1624465991603-ea7793b4fc7d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
									alt="Phone repair technicians"
									className="w-full h-auto rounded-lg"
								/>
							</div>

							<div className="absolute -bottom-6 right-0 sm:-right-6 bg-white/70 backdrop-blur-lg p-6 rounded-lg shadow-lg border border-white/50 max-w-xs">
								<div className="flex items-center mb-3">
									<div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
										{/* 10 */}
									</div>
									<div className="ml-3">
										<p className="font-bold text-gray-800">
											Experience built on{" "}
											<b>
												<u>TRUST</u>
											</b>
										</p>
										<p className="text-sm text-gray-600">Trusted by many</p>
									</div>
								</div>
							</div>
						</div>
					</motion.div>
					<motion.div
						initial={{
							opacity: 0,
							x: 30,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						viewport={{
							once: true,
						}}
						transition={{
							duration: 0.6,
						}}
					>
						<h2 className="text-4xl md:text-4xl mb-6 text-gray-900 font-extrabold">
							<u>SKILLS & TECH SERVICE CENTER</u>
						</h2>
						<p className="text-gray-600 mb-6 text-lg">
							We take pride in our work and stand behind every repair with our
							lifetime warranty.
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800 mb-1">
										Certified Technicians
									</h3>
									<p className="text-gray-600">
										Our repair specialists are certified and trained to fix any
										issue with your devices.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800 mb-1">
										Quality Parts
									</h3>
									<p className="text-gray-600">
										We use only the highest quality replacement parts for all
										our repairs.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800 mb-1">
										Customer Satisfaction
									</h3>
									<p className="text-gray-600">
										Our 98% customer satisfaction rate speaks for itself.
										We&apos;re not happy until you are.
									</p>
								</div>
							</div>
						</div>
						<p className="inline-flex items-center bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
							<Link to="/contact">Get In Touch</Link>
						</p>
					</motion.div>
				</div>
			</section>

			<section className="container px-4 py-20 bg-indigo-50">
				<motion.div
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
					}}
					className="text-center max-w-3xl mx-auto mb-16"
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
						What Our Customers Say
					</h2>
					<p className="text-gray-600 text-lg">
						Don&apos;t just take our word for it. Here&apos;s what our satisfied
						customers have to say about our services.
					</p>
				</motion.div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{testimonials.map((testimonial, index) => (
						<motion.div
							key={`testimonial-${testimoialId}`}
							initial={{
								opacity: 0,
								y: 30,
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
							className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/50"
						>
							<div className="flex items-center mb-4">
								<img
									src={testimonial.avatar}
									alt={testimonial.name}
									className="w-12 h-12 rounded-full object-cover mr-4"
								/>
								<div>
									<h3 className="font-semibold text-gray-800">
										{testimonial.name}
									</h3>
									<p className="text-gray-500 text-sm">{testimonial.role}</p>
								</div>
							</div>
							<div className="flex mb-4">
								{[...Array(testimonial.rating)].map(() => (
									<StarIcon
										key={`star-${ratingId}`}
										className="h-5 w-5 text-yellow-400 fill-current"
									/>
								))}
							</div>
							<p className="text-gray-600">&quot;{testimonial.content}&quot;</p>
						</motion.div>
					))}
				</div>
			</section>
		</>
	);
}
