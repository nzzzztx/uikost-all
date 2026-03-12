import "../css/fitur.css";

import dashboardImg from "../img/landscapepage.png";

import dashboardIcon from "../icons/dashboard.png";
import kosIcon from "../icons/profile.png";
import cashflowIcon from "../icons/keuangan.png";
import riwayatIcon from "../icons/history.png";
import sewaIcon from "../icons/customer.png";
import landingIcon from "../icons/www.png";

const Fitur = () => {
    return (
        <section className="fitur">
            <div className="fitur-bg" />

            <div className="fitur-container">
                <div className="fitur-left">
                    <h2 className="fitur-title">
                        Ada Fitur Apa Saja di <br />
                        <span>Kos Manager?</span>
                    </h2>

                    <p className="fitur-desc">
                        Aplikasi ini dilengkapi dengan berbagai fitur yang dirancang
                        untuk memudahkan pemilik kos dalam mengelola operasional
                        harian secara lebih rapi, efisien, dan terkontrol.
                    </p>

                    <div className="fitur-grid">
                        <div className="fitur-card">
                            <img src={dashboardIcon} alt="Dashboard" />
                            <div>
                                <h4>Dashboard Terpadu</h4>
                                <p>
                                    Pantau ringkasan pemasukan, pengeluaran, kamar,
                                    dan penghuni dalam satu tampilan.
                                </p>
                            </div>
                        </div>

                        <div className="fitur-card">
                            <img src={kosIcon} alt="Manajemen Kos" />
                            <div>
                                <h4>Manajemen Data Kos</h4>
                                <p>
                                    Kelola kamar, tipe kos, data kos, dan status
                                    aktif secara terpusat.
                                </p>
                            </div>
                        </div>

                        <div className="fitur-card">
                            <img src={cashflowIcon} alt="Cashflow" />
                            <div>
                                <h4>Pencatatan Cashflow</h4>
                                <p>
                                    Catat seluruh pemasukan dan pengeluaran kos
                                    secara rapi dan otomatis.
                                </p>
                            </div>
                        </div>

                        <div className="fitur-card">
                            <img src={riwayatIcon} alt="Riwayat Penyewa" />
                            <div>
                                <h4>Riwayat Penyewa</h4>
                                <p>
                                    Simpan dan pantau data penyewa beserta histori
                                    sewa dan pembayaran.
                                </p>
                            </div>
                        </div>

                        <div className="fitur-card">
                            <img src={sewaIcon} alt="Sewa Online" />
                            <div>
                                <h4>Sewa Online</h4>
                                <p>
                                    Kelola permintaan sewa dengan sistem approval
                                    dan notifikasi otomatis.
                                </p>
                            </div>
                        </div>

                        <div className="fitur-card">
                            <img src={landingIcon} alt="Landing Page" />
                            <div>
                                <h4>Landing Page Kos</h4>
                                <p>
                                    Setiap kos mendapatkan landing page profesional
                                    untuk meningkatkan peluang sewa.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="fitur-right">
                    <div className="fitur-image">
                        <img src={dashboardImg} alt="Dashboard Preview" />
                        {/* <button className="play-btn">▶</button> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Fitur;
