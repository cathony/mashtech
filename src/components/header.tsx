import { Link, useRouterState } from "@tanstack/react-router";
import { X as CloseIcon, MenuIcon, PhoneIcon } from "lucide-react";
import { useState } from "react";

export default function Header() {
	const {
		location: { pathname },
	} = useRouterState();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<>
			<header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200/50 shadow-sm">
				<div className="container mx-auto px-4 py-4 flex items-center justify-between">
					<Link to="/" className="flex items-center space-x-2">
						<img
							src="/images/skills.svg"
							alt="skills"
							className="w-[180px] sm:w-[204px] h-auto"
						/>
					</Link>
					<nav className="hidden md:flex items-center space-x-8 ml-3">
						<NavLink to="/" active={pathname === "/"}>
							HOME
						</NavLink>
						{/* <NavLink to="/products" active={pathname.includes("/products")}>
							SHOP
						</NavLink> */}
						<NavLink to="/services" active={pathname.includes("/services")}>
							SERVICES
						</NavLink>
						<NavLink to="/about-us" active={pathname === "/about-us"}>
							ABOUT
						</NavLink>
						<NavLink to="/contact" active={pathname === "/our-contact"}>
							CONTACT
						</NavLink>
						{/* <NavLink to="/partners" active={pathname === "/partners"}>
							PARTNERS
						</NavLink> */}
					</nav>
					<div className="flex items-center space-x-4">
						<a
							href="tel:+256751621506"
							className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
							aria-label="Call us"
						>
							<PhoneIcon className="size-6 text-gray-700" />
						</a>
						<button
							type="button"
							onClick={() => setIsMenuOpen(true)}
							className="p-2 rounded-full hover:bg-gray-100 transition-colors md:hidden"
							aria-label="Open menu"
						>
							<MenuIcon className="h-5 w-5 text-gray-700" />
						</button>
					</div>
				</div>
			</header>

			{isMenuOpen && (
				<div className="fixed inset-0 bg-black/50 z-50 md:hidden">
					<div className="absolute right-0 top-0 h-full w-64 bg-white shadow-lg p-5">
						<div className="flex justify-between items-center mb-8">
							<span className="font-bold text-lg">Menu</span>
							<button
								type="button"
								onClick={() => setIsMenuOpen(false)}
								className="p-2 rounded-full hover:bg-gray-100"
								aria-label="Close menu"
							>
								<CloseIcon className="h-5 w-5" />
							</button>
						</div>
						<nav className="flex flex-col space-y-4">
							<MobileNavLink to="/" onClick={() => setIsMenuOpen(false)}>
								HOME
							</MobileNavLink>
							{/* <MobileNavLink
								to="/products"
								onClick={() => setIsMenuOpen(false)}
							>
								SHOP
							</MobileNavLink> */}
							<MobileNavLink
								to="/services"
								onClick={() => setIsMenuOpen(false)}
							>
								SERVICES
							</MobileNavLink>
							<MobileNavLink
								to="/about-us"
								onClick={() => setIsMenuOpen(false)}
							>
								ABOUT
							</MobileNavLink>
							<MobileNavLink to="/contact" onClick={() => setIsMenuOpen(false)}>
								CONTACT
							</MobileNavLink>
							{/* <MobileNavLink
								to="/partners"
								onClick={() => setIsMenuOpen(false)}
							>
								PARTNERS
							</MobileNavLink> */}
						</nav>
					</div>
				</div>
			)}
		</>
	);
}

const NavLink = ({
	to,
	active,
	children,
}: {
	to: string;
	active: boolean;
	children: React.ReactNode;
}) => (
	<Link
		to={to}
		className={`text-sm font-medium transition-colors ${
			active ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
		}`}
	>
		{children}
	</Link>
);
const MobileNavLink = ({
	to,
	onClick,
	children,
}: {
	to: string;
	onClick: () => void;
	children: React.ReactNode;
}) => (
	<Link
		to={to}
		onClick={onClick}
		className="text-gray-800 font-medium py-2 hover:text-blue-600 transition-colors"
	>
		{children}
	</Link>
);
