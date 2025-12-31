import { Link } from "@tanstack/react-router";
import {
	HomeIcon,
	InfoIcon,
	MailIcon,
	PhoneIcon,
	ServerIcon,
	ShieldCheckIcon,
	ShoppingBag,
} from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-gray-900 text-white py-12">
			<div className="container mx-auto px-4">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					<div>
						<h3 className="text-xl font-bold mb-4">
							Skills & Tech Service Center{" "}
						</h3>
						<p className="text-gray-400">
							All in one solution to phone repair services, Laptop & desktop
							services and quality accessories for all your device needs.
						</p>
					</div>
					<div>
						<h4 className="text-lg font-semibold mb-4">Quick Links</h4>
						<ul className="space-y-2 text-gray-400">
							<li>
								<Link
									to="/"
									className="hover:text-white flex gap-2 transition-colors"
								>
									<HomeIcon className="size-6 text-gray-700" />
									Home
								</Link>
							</li>
						
							<li>
								<Link
									to="/products"
									className="hover:text-white gap-2 transition-colors flex"
								>
									<ShoppingBag className="size-6 text-gray-700" />
									Shop
								</Link>
							</li>
							<li>
								<Link
									to="/about-us"
									className="hover:text-white gap-2 transition-colors flex"
								>
									<InfoIcon className="size-6 text-gray-700" />
									About Us
								</Link>
							</li>
							<li>
								<Link
									to="/services"
									className="hover:text-white gap-2 transition-colors flex"
								>
									<ServerIcon className="size-6 text-gray-700" />
									Services
								</Link>
							</li>
							<li>
								<Link
									to="/services/diagnostics"
									className="hover:text-white gap-2 transition-colors flex"
								>
									<ShieldCheckIcon className="size-6 text-gray-700" />
									Diagnostics
								</Link>
							</li>
						</ul>
					</div>
					<div>
						<h4 className="text-lg font-semibold mb-4">Contact Us</h4>
						<address className="text-gray-400 not-italic">
							<p>
								<Link
									to="/contact"
									className="hover:text-white transition-colors flex gap-2"
								>
									<InfoIcon className="size-6 text-gray-700" />
									More Contact info
								</Link>
							</p>
							<a href="mailto:raymonjohns@hmail.com">
								<p className="mt-2 mb-2 flex gap-2">
									<MailIcon className="size-6 text-gray-700 " />
									raymonjohns@gmail.com
								</p>
							</a>
							
							<a className="mt-4" href="tel:+256751621506">
								<p className="flex gap-2">
									<PhoneIcon className="size-6 text-gray-700" />
									(+256) 75162-1506
								</p>
							</a>
						</address>
					</div>
				</div>
				<div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">
					<p>
						&copy; {new Date().getFullYear()} Skills & Tech Service Center | All
						rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
