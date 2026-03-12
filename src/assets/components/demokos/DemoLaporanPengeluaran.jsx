import "../../css/cssdemo/laporanpengeluaran.css";

const dummyLaporan = [
    {
        id: 1,
        tanggal: "2026-01-29",
        ref: "EXP-2026-01-0006",
        kategori: "Galon",
        nama: "Suryanto",
        keterangan: "Beli Galon 10",
        total: 200000,
    },
    {
        id: 2,
        tanggal: "2026-01-01",
        ref: "EXP-2026-01-0004",
        kategori: "Listrik",
        nama: "Suryanto",
        keterangan: "-",
        total: 250000,
    },
    {
        id: 3,
        tanggal: "2026-01-01",
        ref: "EXP-2026-01-0003",
        kategori: "Galon",
        nama: "Suryanto",
        keterangan: "Beli 20 Galon",
        total: 200000,
    },
];

const formatRupiah = (val) =>
    "IDR " + val.toLocaleString("id-ID");

const DemoLaporanPengeluaran = () => {
    const totalAll = dummyLaporan.reduce(
        (sum, i) => sum + i.total,
        0
    );

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="demo-dashboard laporan-pengeluaran">
            <div className="page-header">
                <h2>Daftar Laporan Pengeluaran</h2>
            </div>

            <div className="card filter-card">
                <div className="filter-row">
                    <div>
                        <label>Tgl Mulai *</label>
                        <input type="date" defaultValue="2026-01-01" />
                    </div>
                    <div>
                        <label>Tgl Sampai *</label>
                        <input type="date" defaultValue="2026-01-29" />
                    </div>

                    <div className="filter-actions">
                        <button className="btn-primary">Tampilkan</button>
                        <button
                            className="btn-secondary"
                            onClick={handlePrint}
                        >
                            Print
                        </button>
                        <button className="btn-success">Excel</button>
                    </div>
                </div>
            </div>

            <div className="card table-card print-area">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 to {dummyLaporan.length} of{" "}
                        {dummyLaporan.length} results
                    </span>
                    <input
                        className="table-search"
                        placeholder="Search..."
                    />
                </div>

                <table className="table laporan-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>No Referensi</th>
                            <th>Kategori</th>
                            <th>Nama</th>
                            <th>Keterangan</th>
                            <th>Total Nilai</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyLaporan.map((d) => (
                            <tr key={d.id}>
                                <td>{d.tanggal}</td>
                                <td className="table-name">{d.ref}</td>
                                <td>
                                    <span className="chip kategori">
                                        {d.kategori}
                                    </span>
                                </td>
                                <td>{d.nama}</td>
                                <td>{d.keterangan}</td>
                                <td className="price">
                                    {formatRupiah(d.total)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <span>
                        Total:{" "}
                        <b className="price">
                            {formatRupiah(totalAll)}
                        </b>{" "}
                        <small>
                            Periode: 2026-01-01 s/d 2026-01-29
                        </small>
                    </span>

                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoLaporanPengeluaran;
