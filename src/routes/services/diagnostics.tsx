import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
	AlertCircleIcon,
	CheckIcon,
	SearchIcon,
	SettingsIcon,
	ShieldCheckIcon,
} from "lucide-react";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/services/diagnostics")({
	component: RouteComponent,
});

function RouteComponent() {
	const diagnosticsId = useId();
	const diagnostiCategoryId = useId();
	const singleDiagnosticId = useId();
	const faqId = useId();

	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				isServicePage
				title="Free Diagnostic Services"
				description="Professional assessment of your device issues before any repair begins"
				icon={<ShieldCheckIcon className="h-10 w-10 text-white" />}
				image="https://images.unsplash.com/photo-1691333366942-4e0e597ec970?q=80&w=555&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
							Know Before You Pay
						</h2>
						<p className="text-gray-600 mb-8">
							At SKILLS & TECH SERVICE CENTER, we believe in transparency.
							That&apos;s why we offer free diagnostic services for all devices.
							Our expert technicians will thoroughly examine your device,
							identify the issue, and provide you with a detailed assessment and
							repair quote before any work begins.
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Completely Free
									</h3>
									<p className="text-gray-600">
										Our diagnostic service is 100% free with no obligation to
										proceed with repairs.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Thorough Assessment
									</h3>
									<p className="text-gray-600">
										We use professional tools and techniques to identify all
										issues, not just the obvious ones.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Detailed Report
									</h3>
									<p className="text-gray-600">
										Receive a comprehensive explanation of the problems and
										recommended solutions.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Upfront Pricing
									</h3>
									<p className="text-gray-600">
										Get a clear, no-surprise quote before deciding on repairs.
									</p>
								</div>
							</div>
						</div>
						<div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-blue-800 text-sm">
							<strong>Note:</strong> While our diagnostic service is free, some
							advanced data recovery diagnostics may require a fee due to the
							specialized equipment and time involved. We&apos;ll always inform
							you if any costs apply before proceeding.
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
						className="relative"
					>
						<div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden">
							<img
								src="/images/skills.png"
								alt="Device diagnostics"
								className="w-full h-auto rounded-lg"
							/>
						</div>
						{/* Glassmorphism card overlay */}
						<div className="absolute -bottom-6 -right-6 bg-white/70 backdrop-blur-lg p-6 rounded-lg shadow-lg border border-white/50 max-w-xs">
							<div className="flex items-center mb-3">
								<div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
									<SearchIcon className="h-5 w-5" />
								</div>
								<div className="ml-3">
									<p className="font-bold text-gray-800">Expert Diagnosis</p>
									<p className="text-sm text-gray-600">
										By certified technicians
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="container bg-white px-4 py-20">
				<div className="text-center max-w-3xl mx-auto mb-12">
					<h2 className="text-3xl font-bold mb-6 text-gray-900">
						Our Diagnostic Process
					</h2>
					<p className="text-gray-600 text-lg">
						We follow a systematic approach to diagnose issues with your device,
						ensuring nothing is missed.
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
					{[
						{
							icon: <AlertCircleIcon className="h-8 w-8 text-blue-600" />,
							title: "Initial Assessment",
							description:
								"We listen to your concerns and note the symptoms you've experienced with your device.",
						},
						{
							icon: <SearchIcon className="h-8 w-8 text-blue-600" />,
							title: "Physical Inspection",
							description:
								"Our technicians examine the physical condition of your device for visible damage or issues.",
						},
						{
							icon: <SettingsIcon className="h-8 w-8 text-blue-600" />,
							title: "Technical Testing",
							description:
								"We run specialized diagnostic tools to identify hardware and software problems.",
						},
						{
							icon: <ShieldCheckIcon className="h-8 w-8 text-blue-600" />,
							title: "Detailed Report",
							description:
								"You receive a comprehensive report with our findings and repair recommendations.",
						},
					].map((step, index) => (
						<motion.div
							key={`diagnostic-process-${diagnosticsId}`}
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
							className="bg-white rounded-lg shadow-md border border-gray-100 p-6 text-center"
						>
							<div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
								{step.icon}
							</div>
							<h3 className="text-xl font-bold mb-3 text-gray-900">
								{step.title}
							</h3>
							<p className="text-gray-600">{step.description}</p>
						</motion.div>
					))}
				</div>
			</section>

			<section className="container px-4 py-20">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					<div>
						<h2 className="text-3xl font-bold mb-8 text-gray-900">
							What We Diagnose
						</h2>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
							{[
								{
									title: "Hardware Issues",
									items: [
										"Screen damage",
										"Battery problems",
										"Charging issues",
										"Button malfunctions",
										"Camera problems",
										"Speaker/microphone issues",
										"Water damage assessment",
									],
								},
								{
									title: "Software Issues",
									items: [
										"Operating system errors",
										"App crashes",
										"Performance problems",
										"Boot failures",
										"Update issues",
										"Data corruption",
										"Virus/malware detection",
									],
								},
							].map((category, index) => (
								<motion.div
									key={`diagnostic-category-${diagnostiCategoryId}`}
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
									className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-gray-100"
								>
									<h3 className="text-xl font-bold mb-4 text-gray-900">
										{category.title}
									</h3>
									<ul className="space-y-2">
										{category.items.map((item) => (
											<li
												key={`diagnostic-category-item-${singleDiagnosticId}`}
												className="flex items-start"
											>
												<CheckIcon className="h-5 w-5 text-blue-600 mr-2 shrink-0 mt-0.5" />
												<span className="text-gray-600">{item}</span>
											</li>
										))}
									</ul>
								</motion.div>
							))}
						</div>
					</div>
					<div>
						<h2 className="text-3xl font-bold mb-8 text-gray-900">
							Frequently Asked Questions
						</h2>
						<div className="space-y-6">
							{[
								{
									question: "How long does a diagnostic typically take?",
									answer:
										"Basic diagnostics usually take 60 - 120 minutes. More complex issues might require 2-3 hours.",
								},
								{
									question: "Do I need to make an appointment for diagnostics?",
									answer:
										"Walk-ins are welcome, but appointments are recommended to minimize wait times.",
								},
								{
									question: "Will my data be safe during diagnostics?",
									answer:
										"Yes, we prioritize data protection. Our diagnostic procedures are non-invasive and won't affect your personal information.",
								},
								{
									question: "What if you can't fix my device after diagnosis?",
									answer:
										"We'll provide honest recommendations, which may include replacement options if repair isn't feasible or cost-effective.",
								},
							].map((faq, index) => (
								<motion.div
									key={`diagnostic-faq-${faqId}`}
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
									className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-gray-100"
								>
									<h3 className="font-bold text-gray-900 mb-2">
										{faq.question}
									</h3>
									<p className="text-gray-600">{faq.answer}</p>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</section>
			<section className="py-16 container px-4">
				<div className="bg-indigo-700 rounded-xl text-white p-8 md:p-12">
					<div className="text-center max-w-3xl mx-auto">
						<h2 className="text-3xl font-bold mb-6">
							Ready to Experience the SKILLS & TECH SERVICE CENTER Difference?
						</h2>
						<p className="text-blue-100 text-lg mb-8">
							Whether you need a repair, want to browse our accessories, or just
							have questions, our team is here to help.
						</p>
						<div className="flex flex-col sm:flex-row justify-center gap-4">
							<a
								href="tel:+256751621506"
								className="bg-white text-blue-700 font-medium px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors"
							>
								Contact Us Today
							</a>
							<a
								href="/contact"
								className="bg-transparent border border-white text-white font-medium px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
							>
								Get in touch
							</a>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
