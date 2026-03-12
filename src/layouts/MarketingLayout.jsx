import { Outlet } from "react-router-dom";
import Navbar from "../assets/components/Navbar";

export default function MarketingLayout() {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
}
