import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
	CheckIcon,
	FileCodeIcon,
	LaptopIcon,
	ShieldIcon,
	SmartphoneIcon,
	TabletIcon,
} from "lucide-react";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/services/software-troubleshooting")({
	component: RouteComponent,
});

function RouteComponent() {
	const faqId = useId();

	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				isServicePage
				title="Software Services & Troubleshooting"
				description="Resolve software issues, remove viruses, and optimize your device's performance"
				icon={<FileCodeIcon className="h-10 w-10 text-white" />}
				image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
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
						className="order-2 lg:order-1"
					>
						<h2 className="text-3xl font-bold mb-6 text-gray-900">
							Software Solutions for All Your Devices
						</h2>
						<p className="text-gray-600 mb-8">
							Software issues can be frustrating and disruptive to your daily
							life and work. Our expert technicians provide comprehensive
							software troubleshooting services to diagnose and resolve problems
							with your smartphones, tablets, and computers. From virus removal
							to system optimization, we have the skills and tools to get your
							device running smoothly again.
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Operating System Issues
									</h3>
									<p className="text-gray-600">
										Resolve crashes, freezes, boot problems, and update errors.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Virus & Malware Removal
									</h3>
									<p className="text-gray-600">
										Comprehensive scanning and removal of harmful software.
									</p>
								</div>
							</div>

							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Performance Optimization
									</h3>
									<p className="text-gray-600">
										Speed up your device and improve battery life with expert
										tuning.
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
						className="order-1 lg:order-2"
					>
						<div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 relative">
							<img
								src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
								alt="Software troubleshooting"
								className="w-full h-auto rounded-lg shadow-lg"
							/>
							<div className="absolute -bottom-4 -right-4 bg-white/20 backdrop-blur-lg p-4 rounded-lg border border-white/20 shadow-lg">
								<div className="text-xl font-bold">50+</div>
								<div className="text-sm">Software issues resolved monthly</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="container bg-white px-4 py-20">
				<h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
					Our Software Troubleshooting Services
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
							<h3 className="text-2xl font-bold">
								Smartphone Software Services
							</h3>
						</div>
						<div className="p-6">
							<div className="space-y-4 mb-6">
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">OS Troubleshooting</span>
									<span className="font-semibold text-gray-900">
										UGX 10,000/
									</span>
								</div>

								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										Performance Optimization
									</span>
									<span className="font-semibold text-gray-900">
										UGX 15,000/
									</span>
								</div>
							</div>
							<ul className="space-y-3 mb-6">
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-blue-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										iPhone & Android support
									</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-blue-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										Software & firmware updates
									</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-indigo-600 mr-2 fleshrink-0 mt-0.5" />
									<span className="text-gray-600">
										iCloud/Google account issues
									</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-blue-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">Factory reset & setup</span>
								</li>
							</ul>
							<p className="text-xl text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model.
							</p>
							<button
								type="button"
								className="w-full bg-purple-600 text-white font-medium py-3 rounded-lg hover:bg-purple-700 transition-colors"
							>
								<Link to="/contact">Schedule Service</Link>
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
							<h3 className="text-2xl font-bold">Tablet Software Services</h3>
						</div>
						<div className="p-6">
							<div className="space-y-4 mb-6">
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">OS Troubleshooting</span>
									<span className="font-semibold text-gray-900">
										UGX 20,000/
									</span>
								</div>

								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										Performance Optimization
									</span>
									<span className="font-semibold text-gray-900">
										UGX 15,000/
									</span>
								</div>
							</div>
							<ul className="space-y-3 mb-6">
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-indigo-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										iPad & Android tablet support
									</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-indigo-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										Software & firmware updates
									</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-indigo-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										iCloud/Google account issues
									</span>
								</li>
							</ul>
							<p className="text-xl text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model.
							</p>
							<button
								type="button"
								className="w-full bg-purple-600 text-white font-medium py-3 rounded-lg hover:bg-purple-700 transition-colors"
							>
								<Link to="/contact">Schedule Service</Link>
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
							<h3 className="text-2xl font-bold">Computer Software Services</h3>
						</div>
						<div className="p-6">
							<div className="space-y-4 mb-6">
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">OS Troubleshooting</span>
									<span className="font-semibold text-gray-900">
										UGX 20,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">OS Installation</span>
									<span className="font-semibold text-gray-900">
										UGX 30,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										Applications installtion.
									</span>
									<span className="font-semibold text-gray-900">
										UGX 20,000/
									</span>
								</div>
								<div className="flex justify-between items-center border-b border-gray-100 pb-2">
									<span className="text-gray-600">
										Performance Optimization
									</span>
									<span className="font-semibold text-gray-900">
										UGX 20,000/
									</span>
								</div>
							</div>
							<ul className="space-y-3 mb-6">
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-purple-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">Windows & macOS support</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-purple-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										Operating system installation
									</span>
								</li>
								<li className="flex items-start">
									<CheckIcon className="h-5 w-5 text-purple-600 mr-2 shrink-0 mt-0.5" />
									<span className="text-gray-600">
										Software installation & setup
									</span>
								</li>
							</ul>
							<p className="text-xl text-gray-500 mb-6">
								<span>
									<b>
										<i>NOTE:</i>
									</b>
								</span>{" "}
								Pricing varies based on device model.
							</p>
							<button
								type="button"
								className="w-full bg-purple-600 text-white font-medium py-3 rounded-lg hover:bg-purple-700 transition-colors"
							>
								<Link to="/contact">Schedule Service</Link>
							</button>
						</div>
					</motion.div>
				</div>
			</section>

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
						<div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 relative">
							<img
								src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
								alt="Virus protection"
								className="w-full h-auto rounded-lg shadow-lg"
							/>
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
						<div className="flex items-center mb-6">
							<ShieldIcon className="h-8 w-8 text-blue-600 mr-3" />
							<h2 className="text-3xl font-bold text-gray-900">
								Virus & Malware Removal
							</h2>
						</div>
						<p className="text-gray-600 mb-6">
							Malicious software can compromise your personal information, slow
							down your device, and cause numerous other problems. Our
							comprehensive virus and malware removal service includes:
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Thorough Scanning
									</h3>
									<p className="text-gray-600">
										We use professional-grade tools to detect all types of
										malicious software.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Complete Removal
									</h3>
									<p className="text-gray-600">
										We eliminate all traces of viruses, malware, spyware, and
										adware.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Security Enhancements
									</h3>
									<p className="text-gray-600">
										We implement measures to prevent future infections.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Performance Restoration
									</h3>
									<p className="text-gray-600">
										We optimize your system to restore normal performance after
										removal.
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="bg-white px-4 py-20">
				<div className="container relative">
					<div className="text-center max-w-3xl mx-auto mb-12">
						<h2 className="text-3xl font-bold mb-6 text-gray-900">
							Frequently Asked Questions
						</h2>
						<p className="text-gray-600 text-lg">
							Find answers to common questions about our software
							troubleshooting services.
						</p>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
						{[
							{
								question:
									"Will I lose my data during software troubleshooting?",
								answer:
									"In most cases, no. We prioritize data preservation during all software repairs. However, we always recommend backing up your important data before any service as a precaution.",
							},
							{
								question:
									"How long does software troubleshooting typically take?",
								answer:
									"Simple issues can often be resolved in 1-2 hours. More complex problems like virus removal or data recovery may take 24-48 hours depending on the severity.",
							},
							{
								question: "Can you recover deleted photos and files?",
								answer:
									"Yes, in many cases we can recover deleted files, photos, and other data. The success rate depends on various factors including how long ago the deletion occurred and whether the storage space has been overwritten.",
							},
							{
								question:
									"Do I need to provide my password for software repairs?",
								answer:
									"Yes, we'll need access to your device to perform software troubleshooting. However, you can change your password before and after the service for security. All information is kept strictly confidential.",
							},
							{
								question: "Can you fix app-specific issues?",
								answer:
									"Yes, we can troubleshoot problems with specific applications, including crashes, performance issues, and data synchronization problems.",
							},
							{
								question: "Do you offer remote software troubleshooting?",
								answer:
									"Yes, for many software issues, we can provide remote assistance without you needing to bring your device to our store. Contact us to determine if your issue can be resolved remotely.",
							},
						].map((faq, index) => (
							<motion.div
								key={`faq-${faqId}`}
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
								className="bg-white rounded-lg shadow-md border border-gray-100 p-6"
							>
								<h3 className="font-bold text-gray-900 mb-3">{faq.question}</h3>
								<p className="text-gray-600">{faq.answer}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<section className="px-4 py-20 bg-indigo-700 text-white">
				<div className="container px-4 text-center">
					<h2 className="text-3xl font-bold mb-8">
						Experiencing Software Issues?
					</h2>
					<p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
						Don&apos;t let software problems slow you down. Our expert
						technicians can diagnose and resolve your issues quickly and
						effectively.
					</p>
					<div className="flex flex-col sm:flex-row justify-center gap-4">
						<Link
							to="/contact"
							className="bg-white text-blue-700 font-medium px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors"
						>
							Schedule a Consultation
						</Link>
						<a
							href="tel:+256751621506"
							className="bg-transparent border border-white text-white font-medium px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
						>
							Call for Immediate Help
						</a>
					</div>
				</div>
			</section>
		</div>
	);
}
