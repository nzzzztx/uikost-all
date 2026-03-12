import "../css/hero.css";

import desktopMockup from "../img/landscapepage.png";
import mobileMockup from "../img/potraitpage.png";
import keuanganIcon from "../icons/keuangan.png";
import homeIcon from "../icons/home.png";
import customerIcon from "../icons/customer.png";
import wwwIcon from "../icons/www.png";

const Hero = () => {

    const waNumber = import.meta.env.VITE_WA_NUMBER;
    const waMessage = import.meta.env.VITE_WA_MESSAGE;

    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

    return (
        <section className="hero">
            <div className="hero-bg" />

            <div className="hero-container">
                <div className="hero-text">
                    <span className="hero-pill">Ngurus Kos Ribet?</span>

                    <h1>
                        Sekarang Bisa Beres dari <br />
                        <span>Satu Dashboard!</span>
                    </h1>

                    <p>
                        Pantau pemasukan, pengeluaran, kamar kosong, hingga data penghuni kos
                        secara otomatis dan real-time dalam satu sistem yang simpel dan mudah
                        digunakan.
                    </p>

                    <div className="hero-action">
                        <a
                            className="btn-primary"
                            href="/kos/demo-dashboard"
                        >Jadwalkan Demo</a>

                        <a
                            className="btn-secondary"
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >Konsultasi Gratis</a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="mockup-stack">
                        <img src={desktopMockup} className="mockup-card desktop" />
                        <img src={mobileMockup} className="mockup-card mobile" />
                    </div>
                </div>
            </div>

            <div className="hero-features">
                <div className="features-container">
                    <Feature icon={keuanganIcon} title="Dashboard Keuangan"
                        text="Pantau pemasukan dan pengeluaran kos secara otomatis dan real-time." />
                    <Feature icon={homeIcon} title="Manajemen Kamar"
                        text="Kelola status kamar kosong dan terisi dengan cepat." />
                    <Feature icon={customerIcon} title="Data Penghuni"
                        text="Simpan dan pantau data penghuni kos lengkap." />
                    <Feature icon={wwwIcon} title="Landing Page Gratis"
                        text="Promosikan kos kamu secara online dan profesional." />
                </div>
            </div>
        </section>
    );
};

const Feature = ({ icon, title, text }) => (
    <div className="feature-box">
        <div className="feature-icon">
            <img src={icon} />
        </div>
        <h4>{title}</h4>
        <p>{text}</p>
    </div>
);

export default Hero;
