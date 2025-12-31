import {
	BatteryChargingIcon,
	FileCodeIcon,
	LaptopIcon,
	ShieldCheckIcon,
	SmartphoneIcon,
	UsbIcon,
} from "lucide-react";
import type { PartnerType, ServiceType, TestimonialType } from "@/types";

export const services: ServiceType[] = [
	{
		icon: <SmartphoneIcon className="size-8" />,
		title: "Phone Repair",
		description:
			"Screen replacement, battery replacement, charging port repair, and more for all major phone brands.",
		link: "/services/phone-repair",
	},

	{
		icon: <LaptopIcon className="size-8" />,
		title: "Computer Repair",
		description:
			"Laptop and desktop repair services including hardware upgrades, software installation, and virus removal.",
		link: "/services/computer-repair",
	},
	{
		icon: <ShieldCheckIcon className="size-8" />,
		title: "Diagnostics",
		description:
			"Free diagnostic service to identify issues with your device before any repair work begins.",
		link: "/services/diagnostics",
	},
	{
		icon: <BatteryChargingIcon className="size-8" />,
		title: "Battery Repair",
		description:
			"Battery replacement and repair services to restore your device's power and extend its lifespan.",
		link: "/services/battery-repair",
	},
	{
		icon: <UsbIcon className="size-8" />,
		title: "Charging Port Repair",
		description:
			"Resolve charging issues with expert repair or replacement of damaged charging ports.",
		link: "/services/charging-port-repair",
	},
	{
		icon: <FileCodeIcon className="size-8" />,
		title: "Software services & Troubleshooting",
		description:
			"Resolve software issues, remove viruses, recover data, and optimize your device and improve performance",
		link: "/services/software-troubleshooting",
	},
];

export const testimonials: TestimonialType[] = [
	{
		name: "A. Stuart",
		role: "Samsung User",
		content:
			"SKILLS & TECH SERVICE CENTER has been handling all my phone repairs for over a year now. Fast, reliable, and always professional. Couldn't ask for better service. Had issues with my Galaxy S8 charging port. They diagnosed and fixed it the same day. Great service i got.",
		avatar:
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrDvO2ak2AC2-fpSFh1Yb4FzFbp0shr9itKhpyII1jZpxDSWcA85ozaY&s",
		rating: 5,
	},
	{
		name: "J. Blair",
		role: "Android User",
		content:
			"I had my Samsung Galaxy Note 8 with software issues repaired here. They were quick, professional, and my phone works like new again! Highly recommend their services.",
		avatar:
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrDvO2ak2AC2-fpSFh1Yb4FzFbp0shr9itKhpyII1jZpxDSWcA85ozaY&s",
		rating: 5,
	},
	{
		name: "B. Johnson",
		role: "iPhone User",
		content:
			"They fixed my cracked iPhone screen in under an hour. The service was amazing and the price was very reasonable. Highly recommend!",
		avatar:
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrDvO2ak2AC2-fpSFh1Yb4FzFbp0shr9itKhpyII1jZpxDSWcA85ozaY&s",
		rating: 5,
	},

	{
		name: "R. Johnathan",
		role: "Samsung Galaxy Owner",
		content:
			"Had issues with my Galaxy A03s's battery life. They diagnosed and fixed it the same day. Great customer service and they really know their stuff.",
		avatar:
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrDvO2ak2AC2-fpSFh1Yb4FzFbp0shr9itKhpyII1jZpxDSWcA85ozaY&s",
		rating: 4,
	},
	{
		name: "O. Norah",
		role: "CPAR Uganda M.D",
		content:
			"SKILLS & TECH SERVICE CENTER has been handling all our company PC repairs for over a year now. Fast, reliable, and always professional. Couldn't ask for better service.",
		avatar:
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrDvO2ak2AC2-fpSFh1Yb4FzFbp0shr9itKhpyII1jZpxDSWcA85ozaY&s",
		rating: 5,
	},
];

export const partners: PartnerType[] = [
	{
		id: 1,
		name: "Global Solutions Inc.",
		description:
			"A leading provider of enterprise software solutions, specializing in cloud-based services and data analytics.",
		logoUrl: "https://placehold.co/128x128/3498db/ffffff?text=GS",
		websiteUrl: "https://globalsolutions.com",
	},
	{
		id: 2,
		name: "Innovate Tech Corp",
		description:
			"Pioneering new technologies in artificial intelligence and machine learning to solve complex business challenges.",
		logoUrl: "https://placehold.co/128x128/2ecc71/ffffff?text=IT",
		websiteUrl: "https://innovatetech.com",
	},
	{
		id: 3,
		name: "Creative Labs",
		description:
			"A creative design agency that helps brands build their identity and connect with their audience through stunning visuals.",
		logoUrl: "https://placehold.co/128x128/e74c3c/ffffff?text=CL",
		websiteUrl: "https://creativelabs.co",
	},
	{
		id: 4,
		name: "Future Finance",
		description:
			"Offering financial technology solutions that streamline payments and investment processes for small businesses.",
		logoUrl: "https://placehold.co/128x128/f1c40f/ffffff?text=FF",
		websiteUrl: "https://futurefinance.io",
	},
];
