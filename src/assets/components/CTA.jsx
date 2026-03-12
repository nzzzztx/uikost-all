import "../css/cta.css";
import bgImg from "../img/hargapage.png";
import waIcon from "../icons/whatsapp.png";

const CTA = () => {

    const waNumber = import.meta.env.VITE_WA_NUMBER;
    const waMessage = import.meta.env.VITE_WA_MESSAGE;

    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

    return (
        <section
            className="cta-only-section"
            style={{ backgroundImage: `url(${bgImg})` }}
        >
            <div className="cta-only-overlay" />

            <div className="cta-only-content">
                <h2>Yuk, Kelola Kos Jadi Lebih Gampang Bareng</h2>

                <p>
                    Capek ngurus kos manual, catat sana-sini, dan kejar-kejaran sama
                    penghuni? Tenang. XMLKos hadir buat bantu kamu kelola kos jadi lebih
                    rapi, praktis, dan profesional. Mulai dari data kamar, penghuni,
                    sampai pembayaran — semua beres dalam satu aplikasi.
                </p>

                <a
                    href={waLink}
                    className="cta-only-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img src={waIcon} alt="WhatsApp" />
                    Kelola Kos Sekarang
                </a>
            </div>
        </section>
    );
};

export default CTA;
