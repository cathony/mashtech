import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckIcon, SmartphoneIcon, TabletIcon, UsbIcon } from "lucide-react";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/services/charging-port-repair")({
	component: RouteComponent,
});

function RouteComponent() {
	const chargingPortIssuesId = useId();
	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				isServicePage
				title="Charging Port Repair"
				description="Fix charging issues and restore power to your devices"
				icon={<UsbIcon className="h-10 w-10 text-white" />}
				image="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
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
							Is Your Device Not Charging Properly?
						</h2>
						<p className="text-gray-600 mb-8">
							Charging port issues are among the most common problems with
							smartphones and tablets. Whether your device won&apos;t charge at
							all, charges intermittently, or requires specific positioning of
							the cable to work, our expert technicians can diagnose and fix the
							problem quickly and affordably.
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Fast Turnaround
									</h3>
									<p className="text-gray-600">
										Most charging port repairs are completed within 60-120
										minutes.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										All Port Types
									</h3>
									<p className="text-gray-600">
										We repair Lightning, USB-C, Micro USB, and other charging
										port types.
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
										We use high-quality replacement components for reliable,
										long-lasting repairs.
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
								src="https://images.unsplash.com/photo-1602526432604-029a709e131c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
								alt="Charging port repair"
								className="w-full h-auto rounded-lg shadow-lg"
							/>
							<div className="absolute -bottom-4 -right-4 bg-white/20 backdrop-blur-lg p-4 rounded-lg border border-white/20 shadow-lg">
								<div className="text-xl font-bold">60-120 min</div>
								<div className="text-sm">Average repair time</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="container bg-white px-4 py-20">
				<div className="text-center max-w-3xl mx-auto mb-12">
					<h2 className="text-3xl font-bold mb-6 text-gray-900">
						Signs You Need Charging Port Repair
					</h2>
					<p className="text-gray-600 text-lg">
						Recognizing the early warning signs of charging port problems can
						help prevent more serious issues with your device.
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{[
						{
							title: "Loose Connection",
							description:
								"Your charging cable feels loose or disconnects easily when plugged in.",
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Loose Connection</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 6v6m0 0v6m0-6h6m-6 0H6"
									/>
								</svg>
							),
						},
						{
							title: "Position Dependent",
							description:
								"You need to hold your cable at a specific angle to charge your device.",
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Position Dependent</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
									/>
								</svg>
							),
						},
						{
							title: "Intermittent Charging",
							description:
								"Your device charges inconsistently, sometimes working and sometimes not.",
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Intermittent Charging</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M13 10V3L4 14h7v7l9-11h-7z"
									/>
								</svg>
							),
						},
						{
							title: "Slow Charging",
							description:
								"Your device charges much slower than it used to, even with the original charger.",
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Slow Charging</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							),
						},
						{
							title: "No Charging",
							description:
								"Your device doesn't charge at all despite trying different cables and power sources.",
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>No Charging</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
									/>
								</svg>
							),
						},
						{
							title: "Visible Damage",
							description:
								"You can see physical damage or debris in the charging port of your device.",
							icon: (
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-8 w-8 text-blue-600"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<title>Visible Damage</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							),
						},
					].map((sign, index) => (
						<motion.div
							key={`charging-port-issue-${chargingPortIssuesId}`}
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
							<div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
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
					Our Charging Port Repair Services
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
							<h3 className="text-2xl font-bold">Phone Charging Port Repair</h3>
						</div>
						<div className="p-6">
							<div className="space-y-4 mb-6">
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">iPhone Lightning Port</span>
									<span className="font-semibold text-gray-900">
										UGX 30,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">USB-C Port</span>
									<span className="font-semibold text-gray-900">
										UGX 30,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">Micro USB Port</span>
									<span className="font-semibold text-gray-900">
										UGX 10,000/
									</span>
								</div>
								<div className="flex justify-between items-center">
									<span className="text-gray-600">Port Cleaning Service</span>
									<span className="font-semibold text-gray-900">
										UGX 5,000/
									</span>
								</div>
							</div>
							<p className="text-sm text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model. All repairs include
								installation and testing.
							</p>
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
							<h3 className="text-2xl font-bold">
								Tablet Charging Port Repair
							</h3>
						</div>
						<div className="p-6">
							<div className="space-y-4 mb-6">
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										iPad Lightning/USB-C Port
									</span>
									<span className="font-semibold text-gray-900">
										UGX 50,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										Android Tablet USB-C Port
									</span>
									<span className="font-semibold text-gray-900">
										UGX 40,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										Android Tablet Micro USB Port
									</span>
									<span className="font-semibold text-gray-900">
										UGX 20,000/
									</span>
								</div>
								<div className="flex justify-between items-center">
									<span className="text-gray-600">Port Cleaning Service</span>
									<span className="font-semibold text-gray-900">
										UGX 5,000/
									</span>
								</div>
							</div>
							<p className="text-sm text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model. All repairs include
								installation and testing.
							</p>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="px-4 py-20 bg-indigo-700 text-white">
				<div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<div>
						<h2 className="text-3xl font-bold mb-6">
							Our Charging Port Repair Process
						</h2>
						<ol className="space-y-6">
							<motion.li
								initial={{
									opacity: 0,
									x: -20,
								}}
								whileInView={{
									opacity: 1,
									x: 0,
								}}
								viewport={{
									once: true,
								}}
								transition={{
									duration: 0.5,
								}}
								className="flex"
							>
								<div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center mr-4 shrink-0">
									<span className="font-bold">1</span>
								</div>
								<div>
									<h3 className="font-bold mb-1">Diagnostic Assessment</h3>
									<p className="text-blue-100">
										We thoroughly examine your device to confirm the charging
										port issue and check for any additional problems.
									</p>
								</div>
							</motion.li>
							<motion.li
								initial={{
									opacity: 0,
									x: -20,
								}}
								whileInView={{
									opacity: 1,
									x: 0,
								}}
								viewport={{
									once: true,
								}}
								transition={{
									duration: 0.5,
									delay: 0.1,
								}}
								className="flex"
							>
								<div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center mr-4 shrink-0">
									<span className="font-bold">2</span>
								</div>
								<div>
									<h3 className="font-bold mb-1">Professional Cleaning</h3>
									<p className="text-blue-100">
										If the issue is due to debris or lint, we carefully clean
										the port using specialized tools.
									</p>
								</div>
							</motion.li>
							<motion.li
								initial={{
									opacity: 0,
									x: -20,
								}}
								whileInView={{
									opacity: 1,
									x: 0,
								}}
								viewport={{
									once: true,
								}}
								transition={{
									duration: 0.5,
									delay: 0.2,
								}}
								className="flex"
							>
								<div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center mr-4 shrink-0">
									<span className="font-bold">3</span>
								</div>
								<div>
									<h3 className="font-bold mb-1">Careful Disassembly</h3>
									<p className="text-blue-100">
										If replacement is needed, we carefully open your device
										using professional tools.
									</p>
								</div>
							</motion.li>
							<motion.li
								initial={{
									opacity: 0,
									x: -20,
								}}
								whileInView={{
									opacity: 1,
									x: 0,
								}}
								viewport={{
									once: true,
								}}
								transition={{
									duration: 0.5,
									delay: 0.3,
								}}
								className="flex"
							>
								<div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center mr-4 shrink-0">
									<span className="font-bold">4</span>
								</div>
								<div>
									<h3 className="font-bold mb-1">Port Replacement</h3>
									<p className="text-blue-100">
										We replace the damaged charging port with a high-quality new
										component.
									</p>
								</div>
							</motion.li>
							<motion.li
								initial={{
									opacity: 0,
									x: -20,
								}}
								whileInView={{
									opacity: 1,
									x: 0,
								}}
								viewport={{
									once: true,
								}}
								transition={{
									duration: 0.5,
									delay: 0.4,
								}}
								className="flex"
							>
								<div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center mr-4 shrink-0">
									<span className="font-bold">5</span>
								</div>
								<div>
									<h3 className="font-bold mb-1">
										Testing & Quality Assurance
									</h3>
									<p className="text-blue-100">
										We thoroughly test the charging function to ensure
										everything works perfectly.
									</p>
								</div>
							</motion.li>
						</ol>
					</div>
					<div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
						<h3 className="text-2xl font-bold mb-6">Charging Port Care Tips</h3>
						<ul className="space-y-3">
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Always insert and remove cables gently to prevent damage</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Keep charging ports clean and free of debris</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Use only high-quality, certified charging cables</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Avoid using your device while it&apos;s charging</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>Keep charging ports away from liquids and moisture</p>
							</li>
							<li className="flex items-start">
								<div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4" />
								</div>
								<p>
									Don&apos;t force a cable that doesn&apos;t fit easily into the
									port
								</p>
							</li>
						</ul>
					</div>
				</div>
			</section>
		</div>
	);
}
