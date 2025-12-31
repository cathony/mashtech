import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AwardIcon, HeartIcon, TargetIcon, UsersIcon } from "lucide-react";
import { useId } from "react";

import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/about-us")({
	component: RouteComponent,
});

function RouteComponent() {
	const membersId = useId();
	const locationsId = useId();
	const coreValuesId = useId();

	return (
		<div className="bg-purple-50">
			<BreadcrumbNav
				title="SKILLS & TECH SERVICE CENTER"
				description="Your trusted partner for device repairs. We're committed to providing exceptional service with guaranteed quality and customer satisfaction."
			/>

			<section className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 px-4 overflow-hidden">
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
					<h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
					<p className="text-gray-600 mb-6">
						SKILLS & TECH SERVICE CENTER founder, <b>S. ROBERT</b>, recognized
						the need for reliable, transparent phone repair services in the
						community. What started as a small operation in his garage quickly
						grew into a trusted local business.
					</p>

					<p className="text-gray-600">
						Today, SKILLS & TECH SERVICE CENTER is a leader in the device repair
						industry in the small Town, known for our technical expertise, fast
						turnaround times, and limited warranty on all repairs.
					</p>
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
							src="/images/about.png"
							alt="Phone repair technician working"
							className="w-full h-auto rounded-lg"
							width={600}
							height={600}
						/>
					</div>
					<div className="absolute -bottom-6 -right-6 bg-white/70 backdrop-blur-lg p-6 rounded-lg shadow-lg border border-white/50 max-w-xs">
						<div className="flex items-center space-x-4">
							{/* <div className="text-center">
                <div className="text-blue-600 font-bold">2013</div>
                <div className="text-xs text-gray-600">Founded</div>
              </div> */}
							<div className="h-0.5 w-8 bg-gray-300"></div>
							<div className="text-center">
								<div className="text-blue-600 font-bold">100+</div>
								<div className="text-xs text-gray-600">Repairs</div>
							</div>
							<div className="h-0.5 w-8 bg-gray-300"></div>
							<div className="text-center">
								<div className="text-blue-600 font-bold">Today</div>
								<div className="text-xs text-gray-600">Growing</div>
							</div>
							<div className="h-0.5 w-8 bg-gray-300"></div>
						</div>
					</div>
				</motion.div>
			</section>

			<section className="py-20 container px-4 bg-white">
				<div className="text-center max-w-3xl mx-auto mb-16">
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
					>
						<h2 className="text-3xl font-bold mb-6 text-gray-900">
							Our Core Values
						</h2>
						<p className="text-gray-600 text-lg">
							These principles guide everything we do at SKILLS & TECH SERVICE
							CENTER, from how we repair your devices to how we interact with
							our customers and community.
						</p>
					</motion.div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					{[
						{
							icon: <AwardIcon className="h-10 w-10 text-blue-600" />,
							title: "Quality",
							description:
								"We use only premium parts and thorough testing procedures to ensure lasting repairs.",
						},
						{
							icon: <HeartIcon className="h-10 w-10 text-blue-600" />,
							title: "Integrity",
							description:
								"We're honest about what needs fixing and transparent with our pricing—no surprises.",
						},
						{
							icon: <TargetIcon className="h-10 w-10 text-blue-600" />,
							title: "Innovation",
							description:
								"We continuously train on the latest repair techniques and emerging technologies.",
						},
						{
							icon: <UsersIcon className="h-10 w-10 text-blue-600" />,
							title: "Community",
							description:
								"We're committed to making a positive impact in the communities we serve.",
						},
					].map((value, index) => (
						<motion.div
							key={`value-${coreValuesId}`}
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
							className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 border border-gray-100 text-center"
						>
							<div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
								{value.icon}
							</div>
							<h3 className="text-xl font-bold mb-3 text-gray-900">
								{value.title}
							</h3>
							<p className="text-gray-600">{value.description}</p>
						</motion.div>
					))}
				</div>
			</section>

			<section className="py-20 container px-4">
				<div className="text-center max-w-3xl mx-auto mb-16">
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
					>
						<h2 className="text-3xl font-bold mb-6 text-gray-900">
							Meet Our Team
						</h2>
						<p className="text-gray-600 text-lg">
							Our certified technicians and staff are the heart of SKILLS & TECH
							SERVICE CENTER. With years of experience and dedication to
							customer service, they&apos;re ready to solve your device
							problems.
						</p>
					</motion.div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					{[
						{
							name: "S. ROBERT",
							role: "Founder & CEO",
							image:
								"https://lh3.googleusercontent.com/p/AF1QipPc6BDGoyNPcXAc8bm4URXaiC-peJaRRWjOlBBM=s680-w680-h510-rw",
							bio: "With over 5 years in electronics repair, SKILLS & TECH SERVICE CENTER with a vision for quality service and customer satisfaction.",
						},
						{
							name: "Raymon Johns",
							role: "Lead Technician",
							image:
								"https://preview.redd.it/trying-to-improve-my-risk-management-v0-emslg763iowe1.jpg?width=640&crop=smart&auto=webp&s=16f98d16280bfb9285a7d24b3b382c42bf7ff034",
							bio: "Raymon is an apprecieated technician with expertise in hardware and software repairs.",
						},
					].map((member, index) => (
						<motion.div
							key={`member-${membersId}`}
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
							className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-gray-100"
						>
							<img
								src={member.image}
								alt={member.name}
								className="w-full h-64 object-cover object-center"
							/>
							<div className="p-6">
								<h3 className="text-xl font-bold mb-1 text-gray-900">
									{member.name}
								</h3>
								<p className="text-blue-600 font-medium mb-3">{member.role}</p>
								<p className="text-gray-600">{member.bio}</p>
							</div>
						</motion.div>
					))}
				</div>
			</section>

			<section className="py-20 container px-4 bg-indigo-700 text-white">
				<div className="text-center max-w-3xl mx-auto mb-16">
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
					>
						<h2 className="text-3xl font-bold mb-6">Our Location</h2>
						<p className="text-blue-100 text-lg">
							Visit us at any of our convenient location for fast, professional
							device repair services.
						</p>
					</motion.div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{[
						{
							name: "Downtown Branch",
							address: "Lugonjo, Entebbe, Uganda",
							phone: "(256) 751621506",
							hours: "Mon-Fri: 9am-10pm, Sat: 10am-7pm",
						},
					].map((location, index) => (
						<motion.div
							key={`location-${locationsId}`}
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
							className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
						>
							<h3 className="text-xl font-bold mb-3">{location.name}</h3>
							<div className="space-y-2 text-blue-100">
								<p>{location.address}</p>
								<p>Phone: {location.phone}</p>
								<p>Hours: {location.hours}</p>
							</div>
							<button
								type="button"
								className="mt-6 bg-white text-blue-700 font-medium px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors"
							>
								<a
									href="https://www.google.com/maps/place/Skills+Phone+Service+Centre/data=!4m2!3m1!1s0x0:0xcb5c1ea84aa57da?sa=X&ved=1t:2428&ictx=111"
									target="_blank"
									rel="noopener noreferrer"
								>
									Get Directions
								</a>
							</button>
						</motion.div>
					))}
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
								href="/services/diagnostics"
								className="bg-transparent border border-white text-white font-medium px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
							>
								Get a Free Diagnostic guide
							</a>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
