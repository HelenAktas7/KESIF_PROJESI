import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import PublicNavbar from "./PublicNavbar";

export default function PublicLayout() {
    const location = useLocation();

    const isHome = location.pathname === "/";
    return (
        <>
            <PublicNavbar variant={isHome ? "transparent" : "white"} />
            <ScrollToTop />
            <Outlet />
            <Footer />
        </>
    );
}


