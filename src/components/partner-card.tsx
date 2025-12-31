import { BuildingIcon, GlobeIcon } from "../components/icons";

export default function PartnerCard({
	name,
	description,
	logoUrl,
	websiteUrl,
}: {
	name: string;
	description: string;
	logoUrl: string;
	websiteUrl: string;
}) {
	return (
		<div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
			<div className="flex items-center space-x-4 mb-4">
				{logoUrl ? (
					<img
						src={logoUrl}
						alt={`${name} logo`}
						className="w-16 h-16 rounded-full object-cover"
					/>
				) : (
					<div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
						<BuildingIcon />
					</div>
				)}

				<div>
					<h3 className="text-xl font-semibold text-gray-900">{name}</h3>
					<p className="text-sm text-gray-500">{websiteUrl}</p>
				</div>
			</div>
			<p className="text-gray-700 mb-4">{description}</p>
			<a
				href={websiteUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
			>
				<GlobeIcon />
				Visit Website
			</a>
		</div>
	);
}
