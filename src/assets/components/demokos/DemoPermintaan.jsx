import "../../css/cssdemo/datapermintaan.css";
import kamarImg from "../../img/heropage.png";

const dummyPermintaan = [
    {
        id: 1,
        nama: "Firman",
        whatsapp: "08481981",
        email: "firman@gmail.com",
        alamat: "Adawda",
        kos: "Kos Anugrah Rinjani",
        kamar: "Kamar Asikin",
        lantai: "2",
        tipe: "Bulanan",
        hargaBulanan: "IDR 550.000.00",
        hargaHarian: "IDR 35.000.00",
        tanggal: "15 Jan 2026 10:51",
        status: "approved",
        catatan: "adwdaw",
        foto: kamarImg,
    },
];

const DemoPermintaan = ({ mode = "list", data, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">
                            Daftar Permintaan Sewa / View
                        </span>
                        <h2>View Rental Request</h2>
                    </div>

                    <button
                        className="btn-secondary"
                        onClick={() =>
                            setActivePage({ page: "permintaan", params: null })
                        }
                    >
                        Kembali
                    </button>
                </div>

                <div className="card permintaan-detail">
                    <div className="permintaan-image">
                        <h4>Foto Kamar</h4>
                        <img src={data.foto} alt={data.kamar} />
                    </div>

                    <div className="permintaan-info">
                        <h4>Data Penyewa</h4>

                        <div className="info-grid">
                            <div>
                                <label>Nama</label>
                                <p>{data.nama}</p>
                            </div>
                            <div>
                                <label>WhatsApp</label>
                                <p>{data.whatsapp}</p>
                            </div>
                            <div>
                                <label>Email</label>
                                <p>{data.email}</p>
                            </div>
                            <div>
                                <label>Alamat</label>
                                <p>{data.alamat}</p>
                            </div>
                        </div>

                        <h4 style={{ marginTop: 20 }}>
                            Informasi Kos & Kamar
                        </h4>

                        <div className="info-grid">
                            <div>
                                <label>Rumah Kos</label>
                                <p>{data.kos}</p>
                            </div>
                            <div>
                                <label>Kamar</label>
                                <p>{data.kamar}</p>
                            </div>
                            <div>
                                <label>Lantai</label>
                                <p>{data.lantai}</p>
                            </div>
                            <div>
                                <label>Tipe Sewa</label>
                                <span className="chip blue">{data.tipe}</span>
                            </div>
                            <div>
                                <label>Harga Bulanan</label>
                                <p className="price">{data.hargaBulanan}</p>
                            </div>
                            <div>
                                <label>Harga Harian</label>
                                <p className="price">{data.hargaHarian}</p>
                            </div>
                        </div>

                        <h4 style={{ marginTop: 20 }}>Catatan & Status</h4>

                        <div className="info-grid">
                            <div>
                                <label>Catatan Penyewa</label>
                                <p>{data.catatan}</p>
                            </div>
                            <div>
                                <label>Status</label>
                                <span className={`chip ${data.status}`}>
                                    {data.status}
                                </span>
                            </div>
                        </div>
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
                        Daftar Permintaan Sewa / List
                    </span>
                    <h2>Daftar Permintaan Sewa</h2>
                </div>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 of {dummyPermintaan.length} results
                    </span>

                    <input className="table-search" placeholder="Search..." />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Nama Penyewa</th>
                            <th>Rumah Kos</th>
                            <th>Kamar</th>
                            <th>Tipe</th>
                            <th>Status</th>
                            <th>Tanggal</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyPermintaan.map((p) => (
                            <tr key={p.id}>
                                <td className="table-name">{p.nama}</td>
                                <td>{p.kos}</td>
                                <td>{p.kamar}</td>
                                <td>
                                    <span className="chip blue">{p.tipe}</span>
                                </td>
                                <td>
                                    <span className={`chip ${p.status}`}>
                                        {p.status}
                                    </span>
                                </td>
                                <td>{p.tanggal}</td>
                                <td className="table-action">
                                    <button
                                        className="btn-aksi"
                                        onClick={() =>
                                            setActivePage({
                                                page: "permintaan-view",
                                                params: p,
                                            })
                                        }
                                    >
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <span>
                        Showing 1 to {dummyPermintaan.length} of{" "}
                        {dummyPermintaan.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoPermintaan;
