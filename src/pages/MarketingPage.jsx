import { useEffect } from "react";
import Hero from "../assets/components/Hero";
import Footer from "../assets/components/Footer";
import About from "../assets/components/About";
import Location from "../assets/components/Location";
import Fitur from "../assets/components/Fitur";
import Harga from "../assets/components/Harga";
// import Testimoni from "../assets/components/Testimoni";
import Faq from "../assets/components/Faq";
import CTA from "../assets/components/CTA";
import Info from "../assets/components/Info";

export default function MarketingPage() {

    useEffect(() => {
        document.title = "Kos Manager";
        const link = document.querySelector("link[rel~='icon']");
        if (link) {
            link.href = "/logofix.png";
            link.type = "image/png";
        }
    }, []);

    return (
        <>

            <section id="hero"><Hero /></section>
            <section id="about"><About /></section>
            <section id="lokasi"><Location /></section>
            <section id="fitur"><Fitur /></section>
            <section id="harga"><Harga /></section>
            {/* <section id="testimoni"><Testimoni /></section> */}
            <section id="faq"><Faq /></section>
            <section id="cta"><CTA /></section>
            <section id="info"><Info /></section>

            <Footer />
        </>
    );
}
