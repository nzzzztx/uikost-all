import "../../css/cssdemo/datapemasukan.css";
import buktiImg from "../../img/teststruk.png";

const dummyPemasukan = [
    {
        id: 1,
        tanggal: "15 Jan 2026",
        invoice: "INV-20260115-0012",
        penghuni: "Sayonol",
        kamar: "Kamar Pertamina",
        metode: "Transfer Bank",
        bank: "CIMB",
        rekening: "85664184",
        atasNama: "Sayonol",
        total: "IDR 300.000,00",
        keterangan: "Bayar 5 Hari Lunas",
        bukti: buktiImg,
    },
];

const DemoPemasukan = ({ mode = "list", data, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">Daftar Pemasukan / View</span>
                        <h2>View Payment</h2>
                    </div>

                    <div className="actions">
                        <button
                            className="btn-secondary"
                            onClick={() =>
                                window.open(data.bukti, "_blank")
                            }
                        >
                            Download Bukti
                        </button>

                        <button
                            className="btn-secondary"
                            onClick={() =>
                                setActivePage({ page: "pemasukan", params: null })
                            }
                        >
                            Kembali
                        </button>
                    </div>
                </div>

                <div className="card pemasukan-detail">
                    <h4>Data Pemasukan</h4>

                    <div className="info-grid">
                        <div>
                            <label>Tanggal Pembayaran</label>
                            <p>{data.tanggal}</p>
                        </div>

                        <div>
                            <label>Metode Pembayaran</label>
                            <p>{data.metode}</p>
                        </div>

                        <div>
                            <label>Total Pembayaran</label>
                            <p className="price">{data.total}</p>
                        </div>

                        <div>
                            <label>Bank</label>
                            <p>{data.bank}</p>
                        </div>

                        <div>
                            <label>No Rekening</label>
                            <p>{data.rekening}</p>
                        </div>

                        <div>
                            <label>Atas Nama</label>
                            <p>{data.atasNama}</p>
                        </div>

                        <div className="full">
                            <label>Keterangan</label>
                            <p>{data.keterangan}</p>
                        </div>

                        <div className="full">
                            <label>Bukti Pembayaran</label>
                            <img
                                src={data.bukti}
                                alt="Bukti Pembayaran"
                                className="bukti-img"
                            />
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
                    <span className="breadcrumb">Daftar Pemasukan / List</span>
                    <h2>Daftar Pemasukan</h2>
                </div>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 of {dummyPemasukan.length} results
                    </span>
                    <input className="table-search" placeholder="Search..." />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>No Pembayaran</th>
                            <th>Penghuni</th>
                            <th>Kamar</th>
                            <th>Metode</th>
                            <th>Total</th>
                            <th>Bukti</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyPemasukan.map((p) => (
                            <tr key={p.id}>
                                <td>{p.tanggal}</td>
                                <td className="table-name">{p.invoice}</td>
                                <td>{p.penghuni}</td>
                                <td>{p.kamar}</td>
                                <td>
                                    <span className="chip blue">{p.metode}</span>
                                </td>
                                <td className="price">{p.total}</td>
                                <td>
                                    <button
                                        className="btn-link"
                                        onClick={() =>
                                            setActivePage({
                                                page: "pemasukan-view",
                                                params: p,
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
                        Showing 1 to {dummyPemasukan.length} of{" "}
                        {dummyPemasukan.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoPemasukan;
