// import Mail from "nodemailer/lib/mailer";
import { Laptop, Smartphone, Tablet, Watch } from "lucide-react";
import type { JSX } from "react";

export type PartnerType = {
	id: number;
	name: string;
	description: string;
	logoUrl: string;
	websiteUrl: string;
};

export type ServiceType = {
	icon: JSX.Element;
	title: string;
	description: string;
	link: string;
};

export type FormValuesType = {
	name: string;
	email: string;
	phone: string;
	deviceType: string;
	issueType: string[];
	details?: string;
	date: string;
	time: string;
};

export type ProductType = {
	id: number;
	name: string;
	slug: string;
	description: string;
	price: number;
	image: string;
	category: string;
	link: string;
	moreDetails?: string;
};

export type TestimonialType = {
	name: string;
	role: string;
	content: string;
	avatar: string;
	rating: number;
};

// export type SendEmailType = {
//   sender: Mail.Address;
//   recipients: Mail.Address[];
//   replyTo: Mail.Address;
//   subject: string;
//   message: string;
// };

export const deviceTypes = [
	{
		value: "iphone",
		label: "iPhone",
		icon: Smartphone,
	},
	{
		value: "android",
		label: "Android Phone",
		icon: Smartphone,
	},
	{
		value: "ipad",
		label: "iPad",
		icon: Tablet,
	},
	{
		value: "tablet",
		label: "Android Tablet",
		icon: Tablet,
	},
	{
		value: "laptop",
		label: "Laptop",
		icon: Laptop,
	},
	{
		value: "watch",
		label: "Smart Watch",
		icon: Watch,
	},
];

export const commonIssues = [
	"Screen Repair",
	"Battery Replacement",
	"Water Damage",
	"Charging Port",
	"Camera Issues",
	"Software Problems",
	"Data Recovery",
	"Other",
];
