import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../images/hero/logo.png";


export default function PublicNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [hovered, setHovered] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const isHome = location.pathname === "/";
    const forceSolid = !isHome;

    const solid = forceSolid || scrolled || hovered;

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${solid
                ? "bg-white/95 backdrop-blur border-b border-gray-200"
                : "bg-transparent"
                }`}
            onMouseEnter={() => isHome && setHovered(true)}
            onMouseLeave={() => isHome && setHovered(false)}
        >
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/*  Bu alan gecici olarak kapatıldı  <Link to="/" className="flex items-center">
                    <img
                        src={logo}
                        alt="BlackSea Discovery"
                        className="h-12"
                    />
                </Link> */}

                <nav className="flex items-center gap-7 text-sm font-medium">
                    <NavItem to="/" solid={solid}>Ana Sayfa</NavItem>
                    <NavItem to="/explore" solid={solid}>Keşfet</NavItem>
                    <NavItem to="/routes" solid={solid}>Rotalar</NavItem>
                    <NavItem to="/about" solid={solid}>Hakkımızda</NavItem>
                </nav>

                <div className={`text-sm ${solid ? "text-gray-700" : "text-white/90"}`}>

                </div>
            </div>
        </header>
    );
}

function NavItem({ to, children, solid }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `transition ${solid
                    ? "text-gray-800 hover:text-gray-950"
                    : "text-white/90 hover:text-white"
                } ${isActive ? "underline underline-offset-8" : ""}`
            }
        >
            {children}
        </NavLink>
    );
}
