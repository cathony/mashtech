import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckIcon, LaptopIcon } from "lucide-react";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/services/computer-repair/")({
	component: RouteComponent,
});

function RouteComponent() {
	const repairServicesId = useId();
	return (
		<div className="bg-purple-100">
			<BreadcrumbNav
				isServicePage
				title="Computer Repair Services"
				description="Professional solutions for laptops, desktops, and all your computing needs"
				icon={<LaptopIcon className="h-10 w-10 text-white" />}
				image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
			/>

			<section className="container px-4 py-20">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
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
						className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-gray-100"
					>
						<div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-8 w-8"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<title>Hardware Repair</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
								/>
							</svg>
						</div>
						<h3 className="text-xl font-bold mb-3 text-gray-900 text-center">
							Hardware Repair
						</h3>
						<p className="text-gray-600 text-center">
							Screen replacement, keyboard repair, hard drive upgrades, memory
							installation, and more.
						</p>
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
						className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-gray-100"
					>
						<div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-8 w-8"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<title>Software Solutions</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
								/>
							</svg>
						</div>
						<h3 className="text-xl font-bold mb-3 text-gray-900 text-center">
							Software Solutions
						</h3>
						<p className="text-gray-600 text-center">
							Virus removal, operating system installation, data recovery, and
							software troubleshooting.
						</p>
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
						className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-gray-100"
					>
						<div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-8 w-8"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<title>Performance Upgrades</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M13 10V3L4 14h7v7l9-11h-7z"
								/>
							</svg>
						</div>
						<h3 className="text-xl font-bold mb-3 text-gray-900 text-center">
							Performance Upgrades
						</h3>
						<p className="text-gray-600 text-center">
							SSD upgrades, RAM expansion, graphics card installation, and
							system optimization.
						</p>
					</motion.div>
				</div>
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
						<img
							src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
							alt="Computer repair technician"
							className="rounded-lg shadow-lg w-full aspect-square"
						/>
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
						<h2 className="text-3xl font-bold mb-6 text-gray-900">
							Why Choose Our Computer Repair Service?
						</h2>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Experienced Technicians
									</h3>
									<p className="text-gray-600">
										Our certified technicians have years of experience with all
										computer brands.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Quick Turnaround
									</h3>
									<p className="text-gray-600">
										Most repairs are completed within 24-48 hours.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Data Protection
									</h3>
									<p className="text-gray-600">
										We prioritize your data security during all repair
										processes.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">Quality Parts</h3>
									<p className="text-gray-600">
										We use only high-quality replacement components with
										warranty.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Free Diagnostics
									</h3>
									<p className="text-gray-600">
										We diagnose your computer issues at no cost before beginning
										repairs.
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="container bg-white px-4 py-20">
				<h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
					Our Computer Repair Services
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{[
						{
							title: "Screen Replacement",
							description:
								"Replace cracked or damaged laptop screens with high-quality replacements.",
							price: "Starting at UGX 150,000/",
						},
						{
							title: "Virus & Malware Removal",
							description:
								"Remove viruses, malware, and other threats from your computer.",
							price: "Starting at UGX 100,000/",
						},
						{
							title: "Hardware Upgrades",
							description:
								"Upgrade RAM, storage, graphics cards, and other components for better performance.",
							price: "Starting at UGX 20,000/",
						},
						{
							title: "Operating System Installation",
							description:
								"Clean installation of Windows, macOS, or Linux operating systems.",
							price: "Starting at UGX 40,000/",
							link: "More Info",
						},
						{
							title: "PC Cleaning & Optimization",
							description:
								"Physical cleaning and software optimization to improve performance and longevity.",
							price: "Starting at UGX 20,000/",
						},
						{
							title: "Keyboard Replacement",
							description:
								"Replace damaged or non-functioning laptop keyboards.",
							price: "Starting at UGX 50,000/",
						},
					].map((service, index) => (
						<motion.div
							key={`repair-service-${repairServicesId}`}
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
								delay: index * 0.05,
							}}
							className="bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
						>
							<h3 className="text-xl font-bold mb-3 text-gray-900">
								{service.title}
							</h3>
							<p className="text-gray-600 mb-4">{service.description}</p>
							<p className="text-blue-600 font-semibold">{service.price}</p>

							<button
								type="button"
								className="mt-6 font-medium px-6 py-3 rounded-lg transition-colors"
							>
								<a href="/services/computer-repair/os-installation">
									{service.link}
								</a>
							</button>
						</motion.div>
					))}
				</div>
			</section>

			<section className="container px-4 py-20">
				<div className="bg-indigo-700 rounded-xl text-white p-8 md:p-12">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
						<div>
							<h2 className="text-3xl font-bold mb-6">Brands We Support</h2>
							<p className="text-blue-100 mb-8">
								Our technicians are trained to repair all major computer brands
								and models, including:
							</p>
							<div className="grid grid-cols-2 gap-4">
								<ul className="space-y-2 text-blue-100">
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Apple MacBook</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Dell</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>HP</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Lenovo</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Microsoft Surface</span>
									</li>
								</ul>
								<ul className="space-y-2 text-blue-100">
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Asus</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Acer</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Samsung</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>MSI</span>
									</li>
									<li className="flex items-center">
										<CheckIcon className="h-4 w-4 mr-2" />
										<span>Custom Builds</span>
									</li>
								</ul>
							</div>
						</div>
						<div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
							<h3 className="text-2xl font-bold mb-4">Business Solutions</h3>
							<p className="mb-6">
								We offer special services for businesses including:
							</p>
							<ul className="space-y-3">
								<li className="flex items-start">
									<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
										<CheckIcon className="h-4 w-4" />
									</div>
									<p>Managed IT services and support</p>
								</li>
								<li className="flex items-start">
									<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
										<CheckIcon className="h-4 w-4" />
									</div>
									<p>Network setup and maintenance</p>
								</li>
								<li className="flex items-start">
									<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
										<CheckIcon className="h-4 w-4" />
									</div>
									<p>Bulk repair discounts</p>
								</li>
								<li className="flex items-start">
									<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
										<CheckIcon className="h-4 w-4" />
									</div>
									<p>On-site service options</p>
								</li>
							</ul>
							<button
								type="button"
								className="mt-6 bg-white text-blue-700 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
							>
								<a href="/contact">Contact Us for Business Services</a>
							</button>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}
