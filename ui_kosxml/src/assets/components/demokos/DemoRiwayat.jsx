import "../../css/cssdemo/datariwayat.css";
import kamarImg from "../../img/heropage.png";

const dummyRiwayat = [
    {
        id: 1,
        penghuni: "Sayonol",
        kamar: "Kamar Pertamina",
        jenisSewa: "Harian",
        masuk: "15 Jan 2026",
        selesai: "20 Jan 2026",
        lama: "5 Hari",
        total: "IDR 300.000.00",
        status: "Lunas",
        foto: kamarImg,
        catatan: "-",
    },
];

const DemoRiwayat = ({ mode = "list", riwayat, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">Riwayat Penyewa / View</span>
                        <h2>View Riwayat Penyewa</h2>
                    </div>

                    <button
                        className="btn-secondary"
                        onClick={() =>
                            setActivePage({ page: "riwayat", params: null })
                        }
                    >
                        Kembali
                    </button>
                </div>

                <div className="card riwayat-detail">
                    <div className="riwayat-info">
                        <h4>Ringkasan Penyewaan</h4>

                        <div className="info-grid">
                            <div>
                                <label>Penghuni</label>
                                <p>{riwayat.penghuni}</p>
                            </div>

                            <div>
                                <label>Kamar</label>
                                <p>{riwayat.kamar}</p>
                            </div>

                            <div>
                                <label>Jenis Sewa</label>
                                <span className="chip">{riwayat.jenisSewa}</span>
                            </div>

                            <div>
                                <label>Status</label>
                                <span className="chip success">{riwayat.status}</span>
                            </div>

                            <div>
                                <label>Tanggal Masuk</label>
                                <p>{riwayat.masuk}</p>
                            </div>

                            <div>
                                <label>Tanggal Selesai</label>
                                <p>{riwayat.selesai}</p>
                            </div>

                            <div>
                                <label>Lama Sewa</label>
                                <p>{riwayat.lama}</p>
                            </div>

                            <div>
                                <label>Grand Total</label>
                                <p className="price">{riwayat.total}</p>
                            </div>

                            <div>
                                <label>Catatan</label>
                                <p>{riwayat.catatan}</p>
                            </div>
                        </div>
                    </div>

                    <div className="riwayat-image">
                        <h4>Foto Kamar</h4>
                        <img src={riwayat.foto} alt={riwayat.kamar} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="demo-dashboard">
            <div className="page-header">
                <div>
                    <span className="breadcrumb">Riwayat Penyewa / List</span>
                    <h2>Riwayat Penyewa</h2>
                </div>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 of {dummyRiwayat.length} results
                    </span>

                    <input
                        className="table-search"
                        placeholder="Search..."
                    />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Penghuni</th>
                            <th>Kamar</th>
                            <th>Masuk</th>
                            <th>Selesai</th>
                            <th>Grand Total</th>
                            <th>Pembayaran</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyRiwayat.map((r) => (
                            <tr key={r.id}>
                                <td className="table-name">{r.penghuni}</td>
                                <td>{r.kamar}</td>
                                <td>{r.masuk}</td>
                                <td>{r.selesai}</td>
                                <td className="price">{r.total}</td>
                                <td>
                                    <span className="chip success">{r.status}</span>
                                </td>
                                <td>
                                    <button
                                        className="btn-link"
                                        onClick={() =>
                                            setActivePage({
                                                page: "riwayat-view",
                                                params: r,
                                            })
                                        }
                                    >
                                        Detail
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <span>
                        Showing 1 to {dummyRiwayat.length} of {dummyRiwayat.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoRiwayat;
