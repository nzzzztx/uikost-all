import "../../css/cssdemo/datakos.css";

import gambarKos from "../../img/heropage.png";

const dummyKos = [
    {
        id: 1,
        nama: "Kos Anti Badal",
        jenis: "Campur",
        kamar: 400,
        telp: "666666",
        foto: gambarKos,
        owner: "Maya Gaming",
        alamat: "Jl. Spesial dan Darurat Amerika",
        status: "Aktif",
        deskripsi:
            "Kos Anti Badal dengan teknologi canggih setara kekuatan Rusia-Amerika",
    },
];

const dummyKamar = [
    {
        id: 1,
        nama: "Kamar A1",
        lantai: 1,
        hargaBulanan: "Rp 1.000.000",
        kapasitas: 2,
        stok: 10,
        tersedia: true,
    },
    {
        id: 2,
        nama: "Kamar B2",
        lantai: 2,
        hargaBulanan: "Rp 1.250.000",
        kapasitas: 1,
        stok: 0,
        tersedia: false,
    },
];

const DemoDataKos = ({ mode = "list", kos, setActivePage }) => {
    if (mode === "view") {
        return (
            <div className="demo-dashboard">
                <div className="page-header">
                    <h2>View Kelola Kos</h2>

                    <div className="actions">
                        <button className="btn-warning">Edit</button>
                        <button className="btn-primary">Kelola Kamar</button>
                        <button
                            className="btn-secondary"
                            onClick={() =>
                                setActivePage({ page: "data-kos", params: null })
                            }
                        >
                            Tutup
                        </button>
                    </div>
                </div>

                <div className="card kos-detail">
                    <div className="kos-info">
                        <p><b>Nama Kos</b><br />{kos.nama}</p>
                        <p><b>Owner</b><br />{kos.owner}</p>
                        <p><b>Telepon</b><br />{kos.telp}</p>
                        <p><b>Alamat</b><br />{kos.alamat}</p>
                        <p><b>Deskripsi</b><br />{kos.deskripsi}</p>
                    </div>

                    <div className="kos-image">
                        <img src={kos.foto} alt={kos.nama} />
                        <span className="badge-status">{kos.status}</span>
                    </div>

                    <div className="card table-card" style={{ marginTop: "24px" }}>
                        <div className="table-toolbar">
                            <span className="table-info">Daftar Kamar</span>

                            <input
                                className="table-search"
                                placeholder="Search kamar..."
                            />
                        </div>

                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Nama Kamar</th>
                                    <th>Lantai</th>
                                    <th>Harga / Bulan</th>
                                    <th>Kapasitas</th>
                                    <th>Stok</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {dummyKamar.map((k) => (
                                    <tr key={k.id}>
                                        <td className="table-name">{k.nama}</td>
                                        <td>{k.lantai}</td>
                                        <td>{k.hargaBulanan}</td>
                                        <td>{k.kapasitas} orang</td>
                                        <td className="table-number">{k.stok}</td>
                                        <td>
                                            {k.tersedia ? (
                                                <span className="chip">Tersedia</span>
                                            ) : (
                                                <span
                                                    className="chip"
                                                    style={{ opacity: 0.45 }}
                                                >
                                                    Penuh
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="table-footer">
                            <span>
                                Showing 1 to {dummyKamar.length} of {dummyKamar.length} results
                            </span>
                            <button className="per-page">Per page 10</button>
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
                    <span className="breadcrumb">Daftar Kos / List</span>
                    <h2>Daftar Kos</h2>
                </div>

                <button className="btn-primary">Tambah Kos</button>
            </div>

            <div className="card table-card">
                <div className="table-toolbar">
                    <span className="table-info">Showing 1 of {dummyKos.length} results</span>

                    <div className="table-actions">
                        <input
                            className="table-search"
                            placeholder="Search..."
                        />
                    </div>
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Foto</th>
                            <th>Nama</th>
                            <th>Telepon</th>
                            <th>Jenis</th>
                            <th>Jumlah Kamar</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {dummyKos.map((k) => (
                            <tr key={k.id}>
                                <td>
                                    <img src={k.foto} className="table-img" alt={k.nama} />
                                </td>

                                <td className="table-name">{k.nama}</td>
                                <td>{k.telp}</td>

                                <td>
                                    <span className="chip">{k.jenis}</span>
                                </td>

                                <td className="table-number">{k.kamar}</td>

                                <td className="table-action">
                                    <button
                                        className="btn-link"
                                        onClick={() =>
                                            setActivePage({
                                                page: "data-kos-view",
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
                    <span>Showing 1 to {dummyKos.length} of {dummyKos.length} results</span>
                    <button className="per-page">Per page 10</button>
                </div>
            </div>
        </div>
    );

};

export default DemoDataKos;
