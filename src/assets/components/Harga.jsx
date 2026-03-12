import "../css/harga.css";

import hargaBg from "../img/hargapage.png";
import personImg from "../img/asset2.png";
import ceklisIcon from "../icons/ceklis.png";
import whatsappIcon from "../icons/whatsapp.png";

const Harga = () => {

    const waNumber = import.meta.env.VITE_WA_NUMBER;
    const waMessage = import.meta.env.VITE_WA_MESSAGE;

    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

    return (
        <section
            className="harga-section"
            style={{ backgroundImage: `url(${hargaBg})` }}
        >
            <div className="harga-wrapper">
                <div className="harga-left">
                    <img src={personImg} alt="Person" />
                </div>

                <div className="harga-right">
                    <h2>Kelola Kos Lebih Praktis</h2>
                    <p className="harga-desc">
                        Paket manajemen Kos Manager siap bantu kamu urus kos tanpa ribet.
                        Semua serba otomatis, rapi, dan gampang dipantau kapan aja.
                    </p>

                    <div className="harga-card">
                        <div className="harga-badge">SUPER SALE</div>

                        <div className="harga-price">
                            <span className="rp">Rp</span>
                            <span className="nominal">999.000</span>
                            <span className="durasi">/Tahun</span>
                        </div>

                        <ul className="harga-list">
                            <li>
                                <img src={ceklisIcon} alt="check" />
                                Akses penuh semua fitur manajemen kos
                            </li>
                            <li>
                                <img src={ceklisIcon} alt="check" />
                                Layanan & support 24/7 siap bantu kapan saja
                            </li>
                            <li>
                                <img src={ceklisIcon} alt="check" />
                                Akses multi perangkat, fleksibel dimana saja
                            </li>
                        </ul>

                        <a
                            href={waLink}
                            className="btn-harga"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img src={whatsappIcon} alt="wa" />
                            Kelola Kos Sekarang
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Harga;
