import { useState } from "react";
import "../css/faq.css";

import phoneImg from "../img/potraitpage.png";

const faqData = [
    {
        question: "Apakah aplikasi ini cocok untuk pemilik kos kecil?",
        answer:
            "Ya, aplikasi ini dirancang untuk pemilik kos kecil hingga besar agar pengelolaan menjadi lebih rapi dan efisien."
    },
    {
        question: "Apakah saya bisa mengelola lebih dari satu lokasi kos?",
        answer:
            "Bisa. Kamu dapat mengelola banyak lokasi kos dalam satu akun dengan mudah."
    },
    {
        question: "Apakah data saya aman?",
        answer:
            "Keamanan data menjadi prioritas kami dengan sistem proteksi dan backup berkala."
    },
    {
        question: "Apakah aplikasi ini bisa diakses dari mana saja?",
        answer:
            "Bisa. Aplikasi dapat diakses melalui browser di berbagai perangkat."
    },
    {
        question: "Apakah saya perlu keahlian khusus untuk menggunakannya?",
        answer:
            "Tidak. Aplikasi dibuat user-friendly dan mudah digunakan oleh siapa saja."
    },
    {
        question: "Apakah ada biaya tambahan untuk landing page kos?",
        answer:
            "Tidak ada biaya tambahan. Landing page sudah termasuk dalam layanan."
    }
];

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFaq = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section">
            <div className="faq-wrapper">
                <div className="faq-left">
                    <img src={phoneImg} alt="Manajemen Kos App" />
                </div>

                <div className="faq-right">
                    <h2>FAQ Manajemen Kos</h2>
                    <p className="faq-desc">
                        Di bagian FAQ ini, kamu bisa menemukan jawaban dari
                        pertanyaan-pertanyaan umum seputar kos. Semua informasi disajikan
                        agar kamu lebih mudah memahami sebelum memutuskan untuk tinggal di
                        sini.
                    </p>

                    <div className="faq-list">
                        {faqData.map((item, index) => (
                            <div
                                key={index}
                                className={`faq-item ${activeIndex === index ? "active" : ""
                                    }`}
                                onClick={() => toggleFaq(index)}
                            >
                                <div className="faq-question">
                                    <span>{item.question}</span>
                                    <div className="faq-icon">
                                        <span>›</span>
                                    </div>
                                </div>

                                {activeIndex === index && (
                                    <div className="faq-answer">
                                        {item.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;
