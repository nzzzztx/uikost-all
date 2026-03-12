import "../../css/cssdemo/datapenghuni.css";

const dummyPenghuni = [
    {
        id: 1,
        nama: "Sayonol",
        gender: "Perempuan",
        telp: "20684621",
        email: "kalolo@gmail.com",
        alamat: "Jl. Mawar No. 12",
        kelengkapan: "Sebagian",
    },
    {
        id: 2,
        nama: "Firman",
        gender: "Laki-laki",
        telp: "0827312733",
        email: "firman@gmail.com",
        alamat: "Jl. Melati No. 5",
        kelengkapan: "Belum Lengkap",
    },
];

const DemoPenghuni = ({ mode = "list", penghuni, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <h2>View Kelola Penghuni</h2>

                    <div className="actions">
                        <button className="btn-secondary"
                            onClick={() =>
                                setActivePage({ page: "penghuni", params: null })
                            }
                        >
                            Close
                        </button>
                    </div>
                </div>

                <div className="penghuni-card">
                    <h4>Informasi Penghuni</h4>

                    <div className="penghuni-form">
                        <div>
                            <label>Nama</label>
                            <input value={penghuni.nama} disabled />
                        </div>

                        <div>
                            <label>Jenis Kelamin</label>
                            <div className="radio-group">
                                <label>
                                    <input type="radio" checked={penghuni.gender === "Laki-laki"} disabled />
                                    Laki-laki
                                </label>
                                <label>
                                    <input type="radio" checked={penghuni.gender === "Perempuan"} disabled />
                                    Perempuan
                                </label>
                            </div>
                        </div>

                        <div>
                            <label>Telepon / WA</label>
                            <input value={penghuni.telp} disabled />
                        </div>

                        <div>
                            <label>Email</label>
                            <input value={penghuni.email} disabled />
                        </div>

                        <div>
                            <label>Alamat</label>
                            <textarea value={penghuni.alamat} disabled />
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
                    <span className="breadcrumb">Daftar Penghuni / List</span>
                    <h2>Daftar Penghuni</h2>
                </div>

                <button className="btn-primary">Tambah Penghuni</button>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">
                        Showing 1 to {dummyPenghuni.length} of {dummyPenghuni.length} results
                    </span>

                    <input className="table-search" placeholder="Search..." />
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Nama</th>
                            <th>Jenis Kelamin</th>
                            <th>Telepon / WA</th>
                            <th>Email</th>
                            <th>Kelengkapan</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyPenghuni.map((p) => (
                            <tr key={p.id}>
                                <td className="table-name">{p.nama}</td>
                                <td>
                                    <span className="chip">{p.gender}</span>
                                </td>
                                <td>{p.telp}</td>
                                <td>{p.email}</td>
                                <td>
                                    <span className={`chip ${p.kelengkapan === "Belum Lengkap" ? "danger" : ""}`}>
                                        {p.kelengkapan}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        className="btn-link"
                                        onClick={() =>
                                            setActivePage({
                                                page: "penghuni-view",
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
                        Showing 1 to {dummyPenghuni.length} of {dummyPenghuni.length} results
                    </span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );
};

export default DemoPenghuni;
