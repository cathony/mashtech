import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import BreadcrumbNav from "@/components/breadcrumb-nav";
import ContactBookingForm from "@/components/forms/contact-booking-form";

export const Route = createFileRoute("/contact")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="w-full bg-gray-50">
			<BreadcrumbNav
				title="Contact Us"
				description="Book a repair, ask questions about our products, or get technical support."
			/>

			<section className="py-16 container px-4">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					<div>
						<h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
						<div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg mb-8">
							<div className="space-y-6">
								<div className="flex items-start gap-4">
									<div className="bg-blue-100 p-3 rounded-full">
										<a
											href="https://maps.app.goo.gl/ePxBPeVa9ugMk48eA"
											target="_blank"
											rel="noopener noreferrer"
										>
											<MapPin className="h-6 w-6 text-blue-600 animate-pulse" />
										</a>
									</div>
									<div>
										<h3 className="font-semibold text-lg mb-1">
											Visit Our Store
										</h3>
										<p className="text-gray-600">Lugonjo</p>
										<p className="text-gray-600">Trading center</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="bg-blue-100 p-3 rounded-full">
										<a href="tel:+256751621506">
											<p className="text-gray-600 animate-pulse">
												<Phone className="h-6 w-6 text-blue-600" />
											</p>
										</a>
									</div>
									<div>
										<h3 className="font-semibold text-lg mb-1">Call Us</h3>
										<a href="tel:+256751621506">
											<p className="text-gray-600">(256) 751621506</p>
										</a>
										<p className="text-gray-600">
											Mon-Fri: 9AM-10PM, Sat: 10AM-8PM
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="bg-blue-100 p-3 rounded-full">
										<a href="mailto:raymonjohns@gmail.com">
											<Mail className="h-6 w-6 text-blue-600 animate-pulse" />
										</a>
									</div>
									<div>
										<h3 className="font-semibold text-lg mb-1">Email Us</h3>
										<p className="text-gray-600">
											<a href="mailto:raymonjohns@gmail.com">
												raymonjohns@gmail.com
											</a>
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="bg-blue-100 p-3 rounded-full">
										<Clock className="h-6 w-6 text-blue-600 animate-spin" />
									</div>
									<div>
										<h3 className="font-semibold text-lg mb-1">
											Business Hours
										</h3>
										<p className="text-gray-600">
											Monday - Friday: 9:00 AM - 10:00 PM
										</p>
										<p className="text-gray-600">
											Saturday: 10:00 AM - 8:00 PM
										</p>
										<p className="text-gray-600">Sunday: Closed</p>
									</div>
								</div>
							</div>
						</div>

						<div className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg h-64 md:h-[400px]">
							<iframe
								title="our location"
								src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8157290041786!2d32.45441565853548!3d0.06530150744552658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177d853b3e0b167b%3A0xcb5c1ea84aa57da!2sSkills%20Phone%20Service%20Centre!5e0!3m2!1sen!2sug!4v1759589577113!5m2!1sen!2sug"
								width="100%"
								height="100%"
								style={{ border: 0 }}
								loading="lazy"
							></iframe>
						</div>
					</div>

					<div>
						<h2 className="text-2xl font-bold mb-6">Book a Repair</h2>
						<div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg">
							<ContactBookingForm />
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
