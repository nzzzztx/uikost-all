import "../../css/cssdemo/datapengeluaran.css";

const dummyPengeluaran = [
    {
        id: 1,
        tanggal: "2026-01-29",
        kos: "Kos Anti Badai",
        transaksi: "EXP-2026-01-0006",
        kategori: "Galon",
        nama: "Suryanto",
        nilai: "IDR 200.000,00",
        keterangan: "Beli Galon 10",
    },
];

const DemoPengeluaran = ({ mode = "list", data, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">
                            Daftar Pengeluaran / View
                        </span>
                        <h2>View Expense</h2>
                    </div>

                    <button
                        className="btn-secondary"
                        onClick={() =>
                            setActivePage({
                                page: "pengeluaran",
                                params: null,
                            })
                        }
                    >
                        Kembali
                    </button>
                </div>

                <div className="card pengeluaran-detail">
                    <h4>Data Pengeluaran</h4>

                    <div className="info-grid">
                        <div>
                            <label>Tanggal</label>
                            <p>{data.tanggal}</p>
                        </div>

                        <div>
                            <label>Rumah Kos</label>
                            <p>{data.kos}</p>
                        </div>

                        <div>
                            <label>No Transaksi</label>
                            <p>{data.transaksi}</p>
                        </div>

                        <div>
                            <label>Kategori</label>
                            <p>{data.kategori}</p>
                        </div>

                        <div>
                            <label>Nama</label>
                            <p>{data.nama}</p>
                        </div>

                        <div>
                            <label>Nilai</label>
                            <p className="price">{data.nilai}</p>
                        </div>

                        <div className="full">
                            <label>Keterangan</label>
                            <p>{data.keterangan}</p>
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
                        Daftar Pengeluaran / List
                    </span>
                    <h2>Daftar Pengeluaran</h2>
                </div>

                <button className="btn-primary">
                    Tambah Pengeluaran
                </button>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing {dummyPengeluaran.length} result
                    </span>

                    <input
                        className="table-search"
                        placeholder="Search..."
                    />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Kos</th>
                            <th>No Transaksi</th>
                            <th>Kategori</th>
                            <th>Nama</th>
                            <th>Nilai</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyPengeluaran.map((p) => (
                            <tr key={p.id}>
                                <td>{p.tanggal}</td>
                                <td>{p.kos}</td>
                                <td className="table-name">
                                    {p.transaksi}
                                </td>
                                <td>{p.kategori}</td>
                                <td>{p.nama}</td>
                                <td className="price">{p.nilai}</td>
                                <td className="table-action">
                                    <button
                                        className="btn-aksi"
                                        onClick={() =>
                                            setActivePage({
                                                page: "pengeluaran-view",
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
                        Showing 1 to {dummyPengeluaran.length} of{" "}
                        {dummyPengeluaran.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoPengeluaran;
