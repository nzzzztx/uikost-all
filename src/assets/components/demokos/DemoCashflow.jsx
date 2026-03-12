import "../../css/cssdemo/datacashflow.css";

const dummyCashflow = [
    {
        id: 1,
        tanggal: "2026-01-29",
        jenis: "Pengeluaran",
        ref: "EXP-0006",
        metode: "-",
        keterangan: "Beli Galon 10",
        masuk: "IDR 0.00",
        keluar: "IDR 200.000.00",
    },
    {
        id: 2,
        tanggal: "2026-01-15",
        jenis: "Pemasukan",
        ref: "INV-0014",
        metode: "transfer",
        keterangan: "Bayar 5 Hari Lunas",
        masuk: "IDR 300.000.00",
        keluar: "IDR 0.00",
    },
    {
        id: 3,
        tanggal: "2026-01-15",
        jenis: "Pemasukan",
        ref: "INV-0013",
        metode: "ewallet",
        keterangan: "Bayar Lunas 10 hari",
        masuk: "IDR 350.000.00",
        keluar: "IDR 0.00",
    },
    {
        id: 4,
        tanggal: "2026-01-15",
        jenis: "Pemasukan",
        ref: "INV-0012",
        metode: "transfer",
        keterangan: "Bayar 1 Bulan Lunas",
        masuk: "IDR 750.000.00",
        keluar: "IDR 0.00",
    },
    {
        id: 5,
        tanggal: "2026-01-01",
        jenis: "Pengeluaran",
        ref: "EXP-0004",
        metode: "-",
        keterangan: "-",
        masuk: "IDR 0.00",
        keluar: "IDR 250.000.00",
    },
    {
        id: 6,
        tanggal: "2026-01-01",
        jenis: "Pengeluaran",
        ref: "EXP-0003",
        metode: "-",
        keterangan: "Beli 20 Galon",
        masuk: "IDR 0.00",
        keluar: "IDR 200.000.00",
    },
];

const DemoCashflow = () => {
    return (
        <div className="demo-dashboard">
            <div className="page-header">
                <div>
                    <span className="breadcrumb">
                        Daftar Cashflow / List
                    </span>
                    <h2>Daftar Cashflow</h2>
                </div>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 to {dummyCashflow.length} of{" "}
                        {dummyCashflow.length} results
                    </span>

                    <input
                        className="table-search"
                        placeholder="Search..."
                    />
                </div>

                <table className="table cashflow-table">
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
                                    {c.masuk}
                                </td>

                                <td className="price keluar">
                                    {c.keluar}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <span>
                        Showing 1 to {dummyCashflow.length} of{" "}
                        {dummyCashflow.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoCashflow;
