import "../../css/cssdemo/datapenyewa.css";
import kamarImg from "../../img/heropage.png";

const dummyPenyewa = [
    {
        id: 1,
        penghuni: "Sayonol",
        kamar: "Kamar Pertamina",
        jenis: "Harian",
        masuk: "15 Jan 2026",
        selesai: "20 Jan 2026",
        total: "IDR 300.000.00",
        pembayaran: "Lunas",
        status: "selesai",
        foto: kamarImg,
    },
    {
        id: 2,
        penghuni: "Firman",
        kamar: "Kamar Asikin",
        jenis: "Harian",
        masuk: "15 Jan 2026",
        selesai: "25 Jan 2026",
        total: "IDR 350.000.00",
        pembayaran: "Lunas",
        status: "selesai",
        foto: kamarImg,
    },
];

const DemoPenyewa = ({ mode = "list", penyewa, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">Daftar Penyewa / View</span>
                        <h2>View Kelola Penyewaan</h2>
                    </div>

                    <div className="actions">
                        <button className="btn-warning">Edit</button>
                        <button className="btn-danger">Delete</button>
                    </div>
                </div>

                <div className="card penyewa-detail">
                    <div className="penyewa-info">
                        <h4>Ringkasan Penyewaan</h4>

                        <div className="info-grid">
                            <div>
                                <label>Penghuni</label>
                                <p>{penyewa.penghuni}</p>
                            </div>

                            <div>
                                <label>Kamar</label>
                                <p>{penyewa.kamar}</p>
                            </div>

                            <div>
                                <label>Jenis</label>
                                <span className="chip">{penyewa.jenis}</span>
                            </div>

                            <div>
                                <label>Status</label>
                                <span className="chip muted">{penyewa.status}</span>
                            </div>

                            <div>
                                <label>Tanggal Masuk</label>
                                <p>{penyewa.masuk}</p>
                            </div>

                            <div>
                                <label>Tanggal Selesai</label>
                                <p>{penyewa.selesai}</p>
                            </div>

                            <div>
                                <label>Pembayaran</label>
                                <span className="chip success">{penyewa.pembayaran}</span>
                            </div>

                            <div>
                                <label>Grand Total</label>
                                <p className="price">{penyewa.total}</p>
                            </div>
                        </div>
                    </div>

                    <div className="penyewa-image">
                        <h4>Foto Kamar</h4>
                        <img src={penyewa.foto} alt={penyewa.kamar} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="demo-dashboard">
            <div className="page-header">
                <div>
                    <span className="breadcrumb">Daftar Penyewa / List</span>
                    <h2>Daftar Penyewa</h2>
                </div>

                <button className="btn-primary">Tambah Penyewaan</button>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 of {dummyPenyewa.length} results
                    </span>

                    <input className="table-search" placeholder="Search..." />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Penghuni</th>
                            <th>Kamar</th>
                            <th>Jenis</th>
                            <th>Masuk</th>
                            <th>Habis</th>
                            <th>Grand Total</th>
                            <th>Pembayaran</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyPenyewa.map((p) => (
                            <tr key={p.id}>
                                <td className="table-name">{p.penghuni}</td>
                                <td>{p.kamar}</td>
                                <td>
                                    <span className="chip">{p.jenis}</span>
                                </td>
                                <td>{p.masuk}</td>
                                <td>{p.selesai}</td>
                                <td className="price">{p.total}</td>
                                <td>
                                    <span className="chip success">{p.pembayaran}</span>
                                </td>
                                <td>
                                    <span className="chip muted">{p.status}</span>
                                </td>
                                <td className="table-action">
                                    <button
                                        className="btn-aksi"
                                        onClick={() =>
                                            setActivePage({
                                                page: "penyewa-view",
                                                params: p,
                                            })
                                        }
                                    >
                                        Aksi
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <span>
                        Showing 1 to {dummyPenyewa.length} of {dummyPenyewa.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoPenyewa;
