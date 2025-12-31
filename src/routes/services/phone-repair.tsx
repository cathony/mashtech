import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckIcon, SmartphoneIcon } from "lucide-react";
import { useId } from "react";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/services/phone-repair")({
	component: RouteComponent,
});

function RouteComponent() {
	const faqId = useId();
	const repairServicesId = useId();

	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				isServicePage
				title="Phone Repair Services"
				description="Professional repair solutions for all smartphone brands and models"
				icon={<SmartphoneIcon className="h-10 w-10 text-white" />}
				image="https://images.unsplash.com/photo-1581092921461-eab10342863d?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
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
						<img
							src="/images/screen2.png"
							alt="Phone repair technician"
							className="rounded-lg shadow-lg w-full h-auto"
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
							Expert Phone Repair Services
						</h2>
						<p className="text-gray-600 mb-8">
							At SKILLS & TECH SERVICE CENTER, we specialize in fixing all types
							of smartphone issues. Whether you have a cracked screen, battery
							problems, water damage, or software issues, our certified
							technicians have the skills and tools to get your device working
							like new again.
						</p>
						<div className="space-y-4 mb-8">
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										All Major Brands Supported
									</h3>
									<p className="text-gray-600">
										We repair iPhones, Samsung, Google Pixel, LG, Motorola, and
										more.
									</p>
								</div>
							</div>
							<div className="flex items-start">
								<div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
									<CheckIcon className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<h3 className="font-semibold text-gray-800">
										Same-Day Service
									</h3>
									<p className="text-gray-600">
										Most repairs are completed within hours, not days.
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
										We use only high-quality replacement parts with warranty.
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
										Your personal data remains safe and secure during repairs.
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="container px-4 py-20 bg-white">
				<h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
					Our Phone Repair Services
					<p className="py-2"></p>
					<img src="/images/screen.png" alt="screen-fix" 
				className="rounded-2xl"	/>
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{[
						{
							title: "Screen Replacement",
							description:
								"Fix cracked or shattered screens with our premium quality replacement service.",
							price: "Starting at UGX 15,000/",
						},
						{
							title: "Battery Replacement",
							description:
								"Restore your phone's battery life with our professional battery replacement service.",
							price: "Starting at UGX 15,000/",
						},
						{
							title: "Charging Port Repair",
							description:
								"Fix loose connections or damaged charging ports to get your phone charging properly again.",
							price: "Starting at UGX 10,000/",
						},
						{
							title: "Water Damage Treatment",
							description:
								"Specialized service to recover phones from water damage and prevent corrosion.",
							price: "Starting at UGX 15,000/",
						},
						{
							title: "Software Issues",
							description:
								"Resolve software problems, remove viruses, and optimize performance.",
							price: "Starting at UGX 20,000/",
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
								delay: index * 0.1,
							}}
							className="bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
						>
							<h3 className="text-xl font-bold mb-3 text-gray-900">
								{service.title}
							</h3>
							<p className="text-gray-600 mb-4">{service.description}</p>
							<p className="text-blue-600 font-semibold">{service.price}</p>
						</motion.div>
					))}
				</div>
			</section>

			<section className="container px-4 py-20">
				<div className="bg-indigo-700 rounded-xl text-white p-8 md:p-12">
					<div className="text-center max-w-3xl mx-auto">
						<h2 className="text-3xl font-bold mb-6">
							Frequently Asked Questions
						</h2>
						<p className="text-blue-100 mb-12">
							Find answers to the most common questions about our phone repair
							services
						</p>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{[
							{
								question: "How long does a typical phone repair take?",
								answer:
									"Most repairs are completed within 1-2 hours. Complex issues may take up to 24 hours.",
							},
							{
								question: "Will my data be safe during repair?",
								answer:
									"Yes, we take data security seriously. Your personal information remains untouched during repairs.",
							},
							{
								question: "Do I need an appointment?",
								answer:
									"Walk-ins are welcome, but appointments are recommended for faster service.",
							},
							{
								question: "What brands do you repair?",
								answer:
									"We repair all major brands including Apple, Samsung, Google, LG, Motorola, and more.",
							},
							{
								question: "Can you recover data from a damaged phone?",
								answer:
									"In many cases, yes. Our technicians can often recover data from damaged devices.",
							},
						].map((faq, index) => (
							<motion.div
								key={`repair-faq-${faqId}`}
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
								className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
							>
								<h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
								<p className="text-blue-100">{faq.answer}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}
