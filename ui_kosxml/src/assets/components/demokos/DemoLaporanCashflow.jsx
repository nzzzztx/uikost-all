import "../../css/cssdemo/laporancashflow.css";

const dummyCashflow = [
    {
        id: 1,
        tanggal: "2026-01-29",
        jenis: "Pengeluaran",
        ref: "EXP-0006",
        metode: "-",
        keterangan: "Beli Galon 10",
        masuk: 0,
        keluar: 200000,
    },
    {
        id: 2,
        tanggal: "2026-01-15",
        jenis: "Pemasukan",
        ref: "INV-0014",
        metode: "transfer",
        keterangan: "Bayar 5 Hari Lunas",
        masuk: 300000,
        keluar: 0,
    },
    {
        id: 3,
        tanggal: "2026-01-15",
        jenis: "Pemasukan",
        ref: "INV-0013",
        metode: "ewallet",
        keterangan: "Bayar Lunas 10 hari",
        masuk: 350000,
        keluar: 0,
    },
    {
        id: 4,
        tanggal: "2026-01-15",
        jenis: "Pemasukan",
        ref: "INV-0012",
        metode: "transfer",
        keterangan: "Bayar 1 Bulan Lunas",
        masuk: 750000,
        keluar: 0,
    },
    {
        id: 5,
        tanggal: "2026-01-01",
        jenis: "Pengeluaran",
        ref: "EXP-0004",
        metode: "-",
        keterangan: "-",
        masuk: 0,
        keluar: 250000,
    },
    {
        id: 6,
        tanggal: "2026-01-01",
        jenis: "Pengeluaran",
        ref: "EXP-0003",
        metode: "-",
        keterangan: "Beli 20 Galon",
        masuk: 0,
        keluar: 200000,
    },
];

const rupiah = (v) => "IDR " + v.toLocaleString("id-ID");

const DemoLaporanCashflow = () => {
    const totalMasuk = dummyCashflow.reduce((s, i) => s + i.masuk, 0);
    const totalKeluar = dummyCashflow.reduce((s, i) => s + i.keluar, 0);
    const net = totalMasuk - totalKeluar;

    const handlePrint = () => window.print();

    return (
        <div className="demo-dashboard laporan-cashflow">
            <div className="page-header">
                <h2>Daftar Laporan Cashflow</h2>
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
                        <button className="btn-secondary" onClick={handlePrint}>
                            Print
                        </button>
                        <button className="btn-success">Excel</button>
                    </div>
                </div>
            </div>

            <div className="card table-card print-area">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 to {dummyCashflow.length} of{" "}
                        {dummyCashflow.length} results
                    </span>
                    <input className="table-search" placeholder="Search..." />
                </div>

                <table className="table laporan-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Jenis</th>
                            <th>Ref</th>
                            <th>Metode</th>
                            <th>Keterangan</th>
                            <th>Masuk</th>
                            <th>Keluar</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyCashflow.map((c) => (
                            <tr key={c.id}>
                                <td>{c.tanggal}</td>
                                <td>
                                    <span
                                        className={`chip ${c.jenis === "Pemasukan"
                                            ? "success"
                                            : "danger"
                                            }`}
                                    >
                                        {c.jenis}
                                    </span>
                                </td>
                                <td className="table-name">{c.ref}</td>
                                <td>
                                    {c.metode !== "-" ? (
                                        <span className="chip metode">
                                            {c.metode}
                                        </span>
                                    ) : (
                                        "-"
                                    )}
                                </td>
                                <td>{c.keterangan}</td>
                                <td className="price masuk">
                                    {rupiah(c.masuk)}
                                </td>
                                <td className="price keluar">
                                    {rupiah(c.keluar)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer summary">
                    <span>
                        <b>Total Masuk:</b>{" "}
                        <span className="price masuk">
                            {rupiah(totalMasuk)}
                        </span>
                    </span>
                    <span>
                        <b>Total Keluar:</b>{" "}
                        <span className="price keluar">
                            {rupiah(totalKeluar)}
                        </span>
                    </span>
                    <span>
                        <b>Net:</b>{" "}
                        <span className="price net">
                            {rupiah(net)}
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default DemoLaporanCashflow;
