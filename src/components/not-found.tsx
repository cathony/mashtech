import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { HomeIcon, ArrowLeftIcon, SearchIcon } from "lucide-react";

export default function NotFound() {
	return (
		<div className="bg-purple-50 min-h-[80vh] flex items-center">
			<div className="container mx-auto px-4 py-16">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<motion.div
						initial={{
							opacity: 0,
							x: -30,
						}}
						animate={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							duration: 0.6,
						}}
						className="text-center lg:text-left"
					>
						<h1 className="text-6xl md:text-8xl font-bold text-blue-600 mb-6">
							404
						</h1>
						<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
							Page Not Found
						</h2>
						<p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
							Oops! The page you&apos;re looking for seems to have gone missing,
							kind of like that charging cable you can never find.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
							<Link
								to="/"
								className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
							>
								<HomeIcon className="h-5 w-5 mr-2" />
								Back to Home
							</Link>
							<Link
								to="/products"
								className="bg-transparent border border-blue-600 text-blue-600 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
							>
								<SearchIcon className="h-5 w-5 mr-2" />
								Browse Products
							</Link>
						</div>
						<div className="mt-12">
							<h3 className="text-xl font-semibold text-gray-900 mb-4">
								Looking for something specific?
							</h3>
							<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
								<Link
									to="/services/phone-repair"
									className="text-blue-600 hover:text-blue-800 transition-colors font-medium flex items-center"
								>
									<ArrowLeftIcon className="h-4 w-4 mr-2" />
									Phone Repair Services
								</Link>
								<Link
									to="/services/computer-repair"
									className="text-blue-600 hover:text-blue-800 transition-colors font-medium flex items-center"
								>
									<ArrowLeftIcon className="h-4 w-4 mr-2" />
									Computer Repair Services
								</Link>
							</div>
						</div>
					</motion.div>
					<motion.div
						initial={{
							opacity: 0,
							x: 30,
						}}
						animate={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							duration: 0.6,
							delay: 0.2,
						}}
						className="relative"
					>
						<div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 relative z-10">
							<img
								src="https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
								alt="Broken phone screen"
								className="w-full h-auto rounded-lg shadow-lg"
							/>

							<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-md p-8 rounded-full w-40 h-40 flex items-center justify-center shadow-lg border border-white/50">
								<div className="text-center">
									<span className="block text-6xl font-bold text-blue-600">
										404
									</span>
								</div>
							</div>
						</div>

						<div className="absolute -bottom-6 -left-6 bg-purple-400/20 backdrop-blur-lg p-4 rounded-lg border border-white/20 shadow-lg w-24 h-24 flex items-center justify-center">
							<div className="text-center">
								<span className="block text-sm font-medium text-gray-800">
									Need help?
								</span>
								<span className="block text-blue-600 font-bold">Call us!</span>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
