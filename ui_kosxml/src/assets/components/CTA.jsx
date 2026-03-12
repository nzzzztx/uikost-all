import "../css/cta.css";
import bgImg from "../img/hargapage.png";
import waIcon from "../icons/whatsapp.png";

const CTA = () => {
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

                <a href="#" className="cta-only-btn">
                    <img src={waIcon} alt="WhatsApp" />
                    Kelola Kos Sekarang
                </a>
            </div>
        </section>
    );
};

export default CTA;
