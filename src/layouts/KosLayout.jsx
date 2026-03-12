import { Outlet, useLocation } from "react-router-dom";
import { useKos } from "../assets/contexts/KosContext";
import Navbar from "../assets/components/Navbar";
import Footer from "../assets/components/Footer";

export default function UserLayout() {
    const kos = useKos();
    const location = useLocation();

    const isKosPage = location.pathname.startsWith("/kos");

    return (
        <>
            {/* {!isKosPage && <Navbar kos={kos} />} */}

            <main className="page-wrapper">
                <Outlet />
            </main>

            <Footer />
        </>
    );
}
