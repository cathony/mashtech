import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
	BatteryChargingIcon,
	CheckIcon,
	LaptopIcon,
	SmartphoneIcon,
	TabletIcon,
	ZapIcon,
} from "lucide-react";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/services/battery-repair")({
	component: RouteComponent,
});

function RouteComponent() {
	const batteryIssuesId = useId();
	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				isServicePage
				title="Battery Repair & Replacement"
				description="Restore your device's power and extend its lifespan"
				icon={<BatteryChargingIcon className="h-10 w-10 text-white" />}
				image="https://images.unsplash.com/photo-1603539444875-76e7684265f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
			/>

			<section className="container px-4 py-20">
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
						<h2 className="text-3xl font-bold mb-6 text-gray-900">
							Is Your Battery Letting You Down?
						</h2>
						<p className="text-gray-600 mb-8">
							A failing battery can significantly impact your device&apos;s
							performance and reliability. Our expert battery replacement
							service restores your device to full power with high-quality
							replacement batteries that match or exceed the original
							specifications.
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Premium Quality Batteries
									</h3>
									<p className="text-gray-600">
										We use only high-grade batteries that meet or exceed OEM
										specifications.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">Fast Service</h3>
									<p className="text-gray-600">
										Most battery replacements are completed in under an hour.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										6-Month Warranty
									</h3>
									<p className="text-gray-600">
										All our battery replacements come with a 6-month warranty.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Environmentally Responsible
									</h3>
									<p className="text-gray-600">
										We properly recycle all old batteries to protect the
										environment.
									</p>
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
						<div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 relative">
							<img
								src="https://images.unsplash.com/photo-1624465991603-ea7793b4fc7d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1567&q=80"
								alt="Battery replacement"
								className="w-full h-auto rounded-lg shadow-lg"
							/>
							<div className="absolute -bottom-4 -right-4 bg-white/20 backdrop-blur-lg p-4 rounded-lg border border-white/20 shadow-lg">
								<div className="text-xl font-bold">30-60 min</div>
								<div className="text-sm">Average repair time</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="container bg-white px-4 py-20">
				<div className="text-center max-w-3xl mx-auto mb-12">
					<h2 className="text-3xl font-bold mb-6 text-gray-900">
						Signs You Need a Battery Replacement
					</h2>
					<p className="text-gray-600 text-lg">
						Not sure if your battery needs replacing? Here are some common signs
						to look out for:
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{[
						{
							icon: <ZapIcon className="h-8 w-8 text-blue-600" />,
							title: "Rapid Drain",
							description:
								"Your battery drains unusually quickly, even with minimal use.",
						},
						{
							icon: <BatteryChargingIcon className="h-8 w-8 text-blue-600" />,
							title: "Slow Charging",
							description:
								"Your device takes much longer than usual to charge completely.",
						},
						{
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Short Battery Life</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							),
							title: "Short Battery Life",
							description:
								"Your device doesn't hold a charge for as long as it used to.",
						},
						{
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Random Shutdowns</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
									/>
								</svg>
							),
							title: "Random Shutdowns",
							description:
								"Your device unexpectedly powers off, even with battery remaining.",
						},
						{
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Overheating</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							),
							title: "Overheating",
							description:
								"Your device gets unusually hot during charging or regular use.",
						},
						{
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Physical Swelling</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 6v6m0 0v6m0-6h6m-6 0H6"
									/>
								</svg>
							),
							title: "Physical Swelling",
							description:
								"Your device's case is bulging or the screen is separating from the frame.",
						},
					].map((sign, index) => (
						<motion.div
							key={`battery-issue-${batteryIssuesId}`}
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
								delay: index * 0.1,
							}}
							className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-gray-100 text-center"
						>
							<div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
								{sign.icon}
							</div>
							<h3 className="text-xl font-bold mb-3 text-gray-900">
								{sign.title}
							</h3>
							<p className="text-gray-600">{sign.description}</p>
						</motion.div>
					))}
				</div>
			</section>

			<section className="container px-4 py-20">
				<h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
					Battery Replacement Services & Pricing
				</h2>
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
						className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-gray-100"
					>
						<div className="bg-blue-700 p-6 text-white text-center">
							<SmartphoneIcon className="h-12 w-12 mx-auto mb-4" />
							<h3 className="text-2xl font-bold">Phone Battery Replacement</h3>
						</div>
						<div className="p-6">
							<p className="text-sm text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model. All repairs include
								installation and testing.
							</p>
							<button
								type="button"
								className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors"
							>
								<Link to="/contact">Schedule Replacement</Link>
							</button>
						</div>
					</motion.div>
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
							delay: 0.1,
						}}
						className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-gray-100"
					>
						<div className="bg-indigo-700 p-6 text-white text-center">
							<TabletIcon className="h-12 w-12 mx-auto mb-4" />
							<h3 className="text-2xl font-bold">Tablet Battery Replacement</h3>
						</div>
						<div className="p-6">
							<p className="text-sm text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model. All repairs include
								installation and testing.
							</p>
							<button
								type="button"
								className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors"
							>
								<Link to="/contact">Schedule Replacement</Link>
							</button>
						</div>
					</motion.div>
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
							delay: 0.2,
						}}
						className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-gray-100"
					>
						<div className="bg-purple-700 p-6 text-white text-center">
							<LaptopIcon className="h-12 w-12 mx-auto mb-4" />
							<h3 className="text-2xl font-bold">Laptop Battery Replacement</h3>
						</div>
						<div className="p-6">
							<p className="text-sm text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model. All repairs include
								installation and testing.
							</p>
							<button
								type="button"
								className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors"
							>
								<Link to="/contact">Schedule Replacement</Link>
							</button>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="px-4 py-20 bg-indigo-700 text-white">
				<div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<div>
						<h2 className="text-3xl font-bold mb-6">
							Why Choose Our Battery Replacement Service?
						</h2>
						<div className="space-y-4">
							<div className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-5 w-5" />
								</div>
								<div>
									<h3 className="font-semibold text-xl mb-1">
										Quality Guaranteed
									</h3>
									<p className="text-blue-100">
										We use only high-quality batteries that meet or exceed OEM
										specifications.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-5 w-5" />
								</div>
								<div>
									<h3 className="font-semibold text-xl mb-1">
										Expert Installation
									</h3>
									<p className="text-blue-100">
										Our certified technicians ensure proper installation to
										prevent damage to your device.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-5 w-5" />
								</div>
								<div>
									<h3 className="font-semibold text-xl mb-1">
										6-Month Warranty
									</h3>
									<p className="text-blue-100">
										All our battery replacements are backed by a comprehensive
										warranty.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-5 w-5" />
								</div>
								<div>
									<h3 className="font-semibold text-xl mb-1">
										Environmentally Responsible
									</h3>
									<p className="text-blue-100">
										We properly recycle all old batteries to minimize
										environmental impact.
									</p>
								</div>
							</div>
						</div>
					</div>
					<div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
						<h3 className="text-2xl font-bold mb-6">Battery Care Tips</h3>
						<ul className="space-y-3">
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Avoid extreme temperatures that can damage battery cells</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Use original or certified chargers for your device</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Keep your battery level between 20% and 80% when possible</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Avoid completely draining your battery regularly</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>
									Update your device&apos;s software for optimal battery
									performance
								</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>
									Replace your battery every 2-3 years for optimal performance
								</p>
							</li>
						</ul>
					</div>
				</div>
			</section>
		</div>
	);
}
