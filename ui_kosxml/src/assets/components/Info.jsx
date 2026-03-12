import "../css/info.css";

import logo from "../img/logo.png";
import wa from "../icons/whatsapp.png";
import ig from "../icons/instagram.png";
import fb from "../icons/facebook.png";
import mail from "../icons/mail.png";
import web from "../icons/www.png";

const Info = () => {
    return (
        <section className="footer-info">
            <div className="footer-info-wrapper">
                <div className="footer-info-col">
                    <img src={logo} alt="XML Kos" className="footer-info-logo" />
                    <p>
                        Aplikasi manajemen kos yang membantu pemilik kos mengelola kamar,
                        data penghuni, pembayaran, dan laporan keuangan dalam satu sistem
                        yang rapi dan mudah digunakan.
                    </p>
                </div>

                <div className="footer-info-col">
                    <h4>SOCIAL MEDIA</h4>
                    <ul className="footer-info-list">
                        <li><img src={wa} /> <span>0812 5134 533</span></li>
                        <li><img src={ig} /> <span>@kosmanager.com</span></li>
                        <li><img src={fb} /> <span>Kos Manager</span></li>
                        <li><img src={mail} /> <span>info@kosmanager.com</span></li>
                        <li><img src={web} /> <span>kosmanager.com</span></li>
                    </ul>
                </div>

                <div className="footer-info-col">
                    <h4>ALAMAT KANTOR</h4>
                    <p>
                        Perumahan Sidanegara Indah, Jl. Jaya Wijaya No.195, Perumahan Pertamina,
                        Sidanegara, Kec. Cilacap Tengah, Kabupaten Cilacap, Jawa Tengah 53263, Indonesia
                    </p>

                    <div className="footer-info-map">
                        <iframe
                            title="maps"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.5528374187513!2d109.01186717588046!3d-7.731006576622839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e65134b826d6daf%3A0xb7eb9f5247cfb3be!2sPerumahan%20Sidanegara%20Indah%20blok%202!5e0!3m2!1sid!2sid!4v1706250000000!5m2!1sid!2sid"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Info;
