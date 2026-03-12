import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../assets/components/kos/Navbar";
import Hero from "../assets/components/kos/Hero";
import Location from "../assets/components/kos/Location";
import RoomType from "../assets/components/kos/RoomType";
// import Testimoni from "../assets/components/kos/Testimoni";
import Faq from "../assets/components/kos/Faq";
import CTA from "../assets/components/kos/CTA";

import { getKosBySlug } from "../assets/services/kosService";
import { KosProvider } from "../assets/contexts/KosContext";

export default function LandingPage() {
    const { slug } = useParams();
    const [kos, setKos] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const fetchKos = async () => {
            try {
                const res = await getKosBySlug(slug);
                if (mounted) {
                    setKos(res.data ?? res);
                }
            } catch (err) {
                console.error(err);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        fetchKos();
        return () => {
            mounted = false;
        };
    }, [slug]);

    useEffect(() => {
        if (!kos) return;

        document.title = kos.nama ?? "XML Kos";

        const faviconUrl =
            kos.logo_url || kos.logo || "/logofix.png";

        if (!faviconUrl) return;

        document
            .querySelectorAll(
                "link[rel='icon'], link[rel='shortcut icon'], link[rel='apple-touch-icon']"
            )
            .forEach(el => el.remove());

        const icon = document.createElement("link");
        icon.rel = "icon";
        icon.type = "image/png";
        icon.href = faviconUrl + "?v=" + Date.now();

        const shortcut = document.createElement("link");
        shortcut.rel = "shortcut icon";
        shortcut.href = icon.href;

        const apple = document.createElement("link");
        apple.rel = "apple-touch-icon";
        apple.href = icon.href;

        document.head.append(icon, shortcut, apple);
    }, [kos]);



    useEffect(() => {
        if (!kos) return;

        const root = document.documentElement;

        root.style.setProperty("--primary-color", kos.primary_color);
        root.style.setProperty("--secondary-color", kos.secondary_color);
    }, [kos]);


    if (loading || !kos) return null;

    return (
        <KosProvider kos={kos}>
            <Navbar kos={kos} />
            <Hero kos={kos} />
            <Location kos={kos} />
            <RoomType kosList={[kos]} loading={loading} />
            {/* <Testimoni /> */}
            <Faq
                faqs={kos.faqs}
                primaryColor={kos.primary_color}
                secondaryColor={kos.secondary_color}
                kos={kos}
            />
            <CTA kos={kos} />
        </KosProvider>
    );
}
