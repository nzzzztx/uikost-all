import "../../css/cssdemo/datalanding.css";

const dummyLanding = [
    {
        id: 1,
        nama: "Kos Anugrah Rinjani",
        slug: "rumah-kos-anugrah-rinjani",
        url: "http://192.168.2.20:5173/kos/kos-anugrah-singasari",
        alamat: "Jl. Rinjani No.238",
        deskripsi: "Hunian nyaman, aman, dan strategis.",
        whatsapp: "786160561",
        email: "rinjani@xmikos.com",
        primary: "#c44cfc",
        secondary: "#40dfff",
        faq: [
            "Bagaimana cara mendaftar?",
            "Minimal sewa berapa lama?",
            "Apakah boleh membawa hewan?",
        ],
    },
];

const DemoLanding = ({ mode = "list", data, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">
                            Daftar Landing Kos / View
                        </span>
                        <h2>Preview Landing Kos</h2>
                    </div>

                    <button
                        className="btn-secondary"
                        onClick={() =>
                            setActivePage({ page: "landing", params: null })
                        }
                    >
                        Kembali
                    </button>
                </div>

                <div className="card landing-detail">
                    <div className="landing-info">
                        <h4>Informasi Kos</h4>

                        <div className="info-grid">
                            <div>
                                <label>Nama Kos</label>
                                <p>{data.nama}</p>
                            </div>

                            <div>
                                <label>Slug</label>
                                <p>{data.slug}</p>
                            </div>

                            <div>
                                <label>Alamat</label>
                                <p>{data.alamat}</p>
                            </div>

                            <div>
                                <label>Email</label>
                                <p>{data.email}</p>
                            </div>

                            <div>
                                <label>WhatsApp</label>
                                <p>{data.whatsapp}</p>
                            </div>
                        </div>

                        <h4 style={{ marginTop: 20 }}>Tema Warna</h4>
                        <div className="color-row">
                            <span style={{ background: data.primary }} />
                            <span style={{ background: data.secondary }} />
                        </div>

                        <h4 style={{ marginTop: 20 }}>FAQ</h4>
                        <ul className="faq-list">
                            {data.faq.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>

                        <button
                            className="btn-primary"
                            onClick={() => window.open(data.url, "_blank")}
                            style={{ marginTop: 20 }}
                        >
                            Buka Landing UI
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="demo-dashboard">
            <div className="page-header">
                <div>
                    <span className="breadcrumb">
                        Daftar Landing Kos / List
                    </span>
                    <h2>Daftar Landing Kos</h2>
                </div>

                <button className="btn-primary">New Kos</button>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 of {dummyLanding.length} results
                    </span>
                    <input className="table-search" placeholder="Search..." />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Nama Kos</th>
                            <th>Slug</th>
                            <th>URL Landing</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyLanding.map((l) => (
                            <tr key={l.id}>
                                <td className="table-name">{l.nama}</td>
                                <td>{l.slug}</td>
                                <td className="url">
                                    <a href={l.url} target="_blank">
                                        {l.url}
                                    </a>
                                </td>
                                <td className="table-action">
                                    <button
                                        className="btn-link"
                                        onClick={() =>
                                            setActivePage({
                                                page: "landing-view",
                                                params: l,
                                            })
                                        }
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn-aksi"
                                        onClick={() =>
                                            window.open(l.url, "_blank")
                                        }
                                    >
                                        Buka UI
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <span>
                        Showing 1 to {dummyLanding.length} of{" "}
                        {dummyLanding.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoLanding;
