import "../css/about.css";

import phoneMockup from "../img/potraitpage.png";
import personImage from "../img/asset1.png";
import nextIcon from "../icons/next.png";

const AboutSection = () => {

    const waNumber = import.meta.env.VITE_WA_NUMBER;
    const waMessage = import.meta.env.VITE_WA_MESSAGE;

    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

    return (
        <section className="about">
            <div className="about-bg" />

            <div className="about-container">
                <div className="about-visual">
                    <div className="phone-wrapper">
                        <img
                            src={phoneMockup}
                            alt="Aplikasi Manajemen Kos"
                            className="phone-mockup"
                        />
                    </div>

                    <img
                        src={personImage}
                        alt="Pengguna Aplikasi"
                        className="about-person"
                    />
                </div>

                <div className="about-content">
                    <h2>
                        Kenapa Kamu Harus Beralih ke <br />
                        <span>Aplikasi Manajemen Kos?</span>
                    </h2>

                    <p className="about-desc">
                        Dengan sistem yang tepat, bisnis kos bisa berjalan lebih rapi,
                        cepat, dan menguntungkan.
                    </p>

                    <ul className="about-list">
                        <li>
                            <span className="check">
                                <img src={nextIcon} alt="icon" />
                            </span>
                            <div>
                                <strong>Lebih Hemat Waktu</strong>
                                <p>
                                    Semua pengelolaan kos berjalan otomatis sehingga kamu bisa
                                    fokus mengembangkan bisnis.
                                </p>
                            </div>
                        </li>

                        <li>
                            <span className="check">
                                <img src={nextIcon} alt="icon" />
                            </span>
                            <div>
                                <strong>Kontrol Penuh dari Mana Saja</strong>
                                <p>
                                    Pantau kondisi kos kapan saja dan di mana saja dengan data
                                    yang selalu up to date.
                                </p>
                            </div>
                        </li>

                        <li>
                            <span className="check">
                                <img src={nextIcon} alt="icon" />
                            </span>
                            <div>
                                <strong>Bonus Landing Page Gratis</strong>
                                <p>
                                    Dapatkan landing page gratis untuk membantu kos kamu tampil
                                    profesional dan lebih cepat disewa.
                                </p>
                            </div>
                        </li>
                    </ul>

                    <a href={waLink} className="about-btn">
                        Konsultasi Gratis
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
