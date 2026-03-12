import { useEffect, useRef } from "react";

import "../css/testimoni.css";
import userIcon from "../img/user1.png";

const testimoniData = [
    {
        id: 1,
        name: "Ahmad Sahrani",
        role: "Owner Kos Argo",
        text: "Sebelumnya saya mencatat pemasukan dan pengeluaran kos secara manual..."
    },
    {
        id: 2,
        name: "Na Daehoon",
        role: "Owner Kos Titik",
        text: "Mengelola kos di lebih dari satu lokasi awalnya cukup merepotkan..."
    },
    {
        id: 3,
        name: "Rina Putri",
        role: "Owner Kos Melati",
        text: "Fitur laporan bulanannya sangat membantu..."
    },
    {
        id: 4,
        name: "Budi Santoso",
        role: "Owner Kos Mawar",
        text: "Sekarang pengelolaan kos jauh lebih tertata dan efisien."
    }
];

const chunk = (arr, size) =>
    arr.reduce((acc, _, i) => {
        if (i % size === 0) acc.push(arr.slice(i, i + size));
        return acc;
    }, []);

const Testimoni = () => {
    const pages = chunk(testimoniData, 2);
    const trackRef = useRef(null);


    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let index = 0;
        const pageWidth = track.clientWidth;

        const interval = setInterval(() => {
            index++;
            if (index >= track.children.length) index = 0;

            track.scrollTo({
                left: pageWidth * index,
                behavior: "smooth"
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="testimoni-section">
            <div className="testimoni-header">
                <h2>Testimoni Manajemen Kos</h2>
                <p>
                    Berbagai pemilik kos telah merasakan kemudahan dalam mengelola bisnis
                    mereka setelah menggunakan aplikasi manajemen kos ini.
                </p>
            </div>

            <div className="testimoni-wrapper">
                <div className="testimoni-track">
                    {pages.map((page, i) => (
                        <div className="testimoni-page" key={i}>
                            {page.map((item) => (
                                <div className="testimoni-card" key={item.id}>
                                    <span className="quote">“</span>

                                    <p className="testimoni-text">{item.text}</p>

                                    <div className="testimoni-user">
                                        <img src={userIcon} alt={item.name} />
                                        <div>
                                            <h4>{item.name}</h4>
                                            <span>{item.role}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimoni;
