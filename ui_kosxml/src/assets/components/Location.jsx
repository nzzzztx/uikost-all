import "../css/location.css";

const LocationSection = () => {
    return (
        <section className="location">
            <div className="location-container">
                <h2 className="location-title">Lokasi Kantor</h2>
                <p className="location-desc">
                    Kantor kami berada di lokasi strategis dan mudah diakses,
                    memudahkan kolaborasi serta pelayanan terbaik untuk pengguna.
                </p>

                <div className="location-map-card">
                    <iframe
                        title="Lokasi Kantor XMLTronik"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.5528374187513!2d109.01186717588046!3d-7.731006576622839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e65134b826d6daf%3A0xb7eb9f5247cfb3be!2sPerumahan%20Sidanegara%20Indah%20blok%202!5e0!3m2!1sid!2sid!4v1706250000000!5m2!1sid!2sid"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

                    <div className="location-address">
                        Perumahan Sidanegara Indah, Jl. Jaya Wijaya No.195, Perumahan Pertamina,
                        Sidanegara, Kec. Cilacap Tengah, Kabupaten Cilacap, Jawa Tengah 53263, Indonesia
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
