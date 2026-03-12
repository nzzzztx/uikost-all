import "../../css/cssdemo/datakategori.css";

const dummyKategori = [
    {
        id: 1,
        nama: "Galon",
        aktif: true,
        deskripsi: "Pembelian galon air minum",
    },
    {
        id: 2,
        nama: "Gas LPG",
        aktif: true,
        deskripsi: "Gas dapur kos",
    },
    {
        id: 3,
        nama: "Listrik",
        aktif: true,
        deskripsi: "Biaya listrik bulanan",
    },
];

const DemoKategori = ({ mode = "list", data, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <div>
                        <span className="breadcrumb">
                            Daftar Kategori / View
                        </span>
                        <h2>View Expense Category</h2>
                    </div>

                    <button
                        className="btn-secondary"
                        onClick={() =>
                            setActivePage({ page: "kategori", params: null })
                        }
                    >
                        Kembali
                    </button>
                </div>

                <div className="card kategori-detail">
                    <h4>Detail Kategori</h4>

                    <div className="info-grid">
                        <div>
                            <label>Nama Kategori</label>
                            <p>{data.nama}</p>
                        </div>

                        <div>
                            <label>Status</label>
                            <span
                                className={`chip ${data.aktif ? "success" : "muted"
                                    }`}
                            >
                                {data.aktif ? "Aktif" : "Nonaktif"}
                            </span>
                        </div>

                        <div className="full">
                            <label>Deskripsi</label>
                            <p>{data.deskripsi || "-"}</p>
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
                        Daftar Kategori / List
                    </span>
                    <h2>Daftar Kategori</h2>
                </div>

                <button className="btn-primary">Tambah Kategori</button>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 to {dummyKategori.length} of{" "}
                        {dummyKategori.length} results
                    </span>

                    <input
                        className="table-search"
                        placeholder="Search..."
                    />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Nama</th>
                            <th>Aktif</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyKategori.map((k) => (
                            <tr key={k.id}>
                                <td className="table-name">{k.nama}</td>
                                <td>
                                    <span
                                        className={`chip ${k.aktif ? "success" : "muted"
                                            }`}
                                    >
                                        {k.aktif ? "Aktif" : "Nonaktif"}
                                    </span>
                                </td>
                                <td className="table-action">
                                    <button
                                        className="btn-aksi"
                                        onClick={() =>
                                            setActivePage({
                                                page: "kategori-view",
                                                params: k,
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
                        Showing 1 to {dummyKategori.length} of{" "}
                        {dummyKategori.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoKategori;
