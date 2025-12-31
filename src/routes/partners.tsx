import { createFileRoute } from "@tanstack/react-router";
import BreadcrumbNav from "@/components/breadcrumb-nav";

export const Route = createFileRoute("/partners")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="bg-gray-50">
			<BreadcrumbNav
				title="Our Valued Partners"
				description="We are proud to collaborate with these exceptional companies to deliver outstanding value and innovative solutions."
			/>
			<section className="bg-gray-900">
				<div className="container px-6 py-10 mx-auto">
					<div className="grid grid-cols-1 gap-8 mt-8 xl:mt-12 xl:gap-12 md:grid-cols-2 xl:grid-cols-3">

						<div className="overflow-hidden bg-cover rounded-lg cursor-pointer h-96 group"
									style={{ 
									backgroundImage: `url(/images/dumani.jpg)`,
									backgroundSize: 'cover',
									backgroundPosition: 'center',
									backgroundRepeat: 'no-repeat'
									
								}}>
							<div
								className="flex flex-col justify-center w-full h-full px-2 py-2 transition-opacity duration-700 opacity-0 backdrop-blur-sm bg-gray-800/60 group-hover:opacity-100">
								<div className="relative ">
								<div className="p-4 sm:p-6">
									<h1 className="mt-0.5 text-4xl text-white font-extrabold">
										DUMANI MEDIA LIMITED
									</h1>

									<h1 className="mt-2 mb-4 line-clamp-3 text-sm/relaxed text-white">
										A modern creative firm
									</h1>
									<p className="mt-2 mb-4 line-clamp-3 text-sm/relaxed text-white">
										We specialize in custom web design and development, brand
										identity and graphic design, creating unique interfaces that
										enhance online presence and drive marketing success.
									</p>

									<div className="flex items-center gap-3">
										<a
											href="https://dumanimedia.com/"
											target="_blank"
											rel="noopener noreferrer"
											className=""
										>
												<p className="mt-2 text-lg tracking-wider text-blue-400 uppercase ">
									<button className="px-6 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80 w-fit">
									Info 👈🏻
								</button>
								</p>
										</a>
									</div>
								</div>
							</div>
								
								
							</div>
						</div>
						
						<div className="overflow-hidden bg-cover rounded-lg cursor-pointer h-96 group"
									style={{ 
									backgroundImage: `url(/images/almutawa.png)`,
									backgroundSize: 'cover',
									backgroundPosition: 'center',
									backgroundRepeat: 'no-repeat'
									
								}}>
							<div
								className="flex flex-col justify-center w-full h-full px-2 py-2 transition-opacity duration-700 opacity-0 backdrop-blur-sm bg-gray-800/60 group-hover:opacity-100">
								<div className="relative ">
								<div className="p-4 sm:p-6">
									<h1 className="mt-0.5 text-4xl text-white font-extrabold">
										ALMUTAWA ENTERPRISES
									</h1>

									<h1 className="mt-2 mb-4 line-clamp-3 text-sm/relaxed text-white">
										Real estate, Residential, and Rentals
									</h1>
									<p className="mt-2 mb-4 line-clamp-3 text-sm/relaxed text-white">
										Dealers in real Estate Development, Property Managers Real
										Estate brokers & Agents Buying And selling of Plots ,Land,
										Rentals and Property Management.
									</p>

									<div className="flex items-center gap-3">
										<a
											href="https://almutawaenterprises.com/"
											target="_blank"
											rel="noopener noreferrer"
											className=""
										>
												<p className="mt-2 text-lg tracking-wider text-blue-400 uppercase ">
									<button className="px-6 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80 w-fit">
									Info 👈🏻
								</button>
								</p>
										</a>
									</div>
								</div>
							</div>
								
								
							</div>
						</div>

						<div className="overflow-hidden bg-cover rounded-lg cursor-pointer h-96 group"
									style={{ 
									backgroundImage: `url(/images/fresh.png)`,
									backgroundSize: 'cover',
									backgroundPosition: 'center',
									backgroundRepeat: 'no-repeat'
									
								}}>
							<div
								className="flex flex-col justify-center w-full h-full px-2 py-2 transition-opacity duration-700 opacity-0 backdrop-blur-sm bg-gray-800/60 group-hover:opacity-100">
								<div className="relative ">
								<div className="p-4 sm:p-6">
									<h1 className="mt-0.5 text-4xl text-white font-extrabold">
										FRESHMIND MEDIA1
									</h1>

									<h1 className="mt-2 mb-4 line-clamp-3 text-sm/relaxed text-white">
										Bringing Stories to Life, One Frame at a Time.
									</h1>
									<p className="mt-2 mb-4 line-clamp-3 text-sm/relaxed text-white">
										At Fresh Mind Media 1, we are passionate storytellers,
										blending art and technology to create stunning visual
										experiences that leave a lasting impact.
									</p>

									<div className="flex items-center gap-3">
										<a
											href="https://freshmindmedia1.com/"
											target="_blank"
											rel="noopener noreferrer"
											className=""
										>
												<p className="mt-2 text-lg tracking-wider text-blue-400 uppercase ">
									<button className="px-6 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80 w-fit">
									Info 👈🏻
								</button>
								</p>
										</a>
									</div>
								</div>
							</div>
								
								
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
