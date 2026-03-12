import { useState } from "react";
import DemoSidebar from "../assets/components/demokos/DemoSidebar";
import DemoNavbar from "../assets/components/demokos/DemoNavbar";
import Dashboard from "../assets/components/demokos/Dashboard";
import DemoDataKos from "../assets/components/demokos/DemoDataKos";
import DemoPenghuni from "../assets/components/demokos/DemoPenghuni";
import DemoRiwayat from "../assets/components/demokos/DemoRiwayat";
import DemoPenyewa from "../assets/components/demokos/DemoPenyewa";
import DemoPermintaan from "../assets/components/demokos/DemoPermintaan";
import DemoLanding from "../assets/components/demokos/DemoLanding";
import DemoPemasukan from "../assets/components/demokos/DemoPemasukan";
import DemoPengeluaran from "../assets/components/demokos/DemoPengeluaran";
import DemoKategori from "../assets/components/demokos/DemoKategori";
import DemoCashflow from "../assets/components/demokos/DemoCashflow";
import DemoLaporanPemasukan from "../assets/components/demokos/DemoLaporanPemasukan";
import DemoLaporanPengeluaran from "../assets/components/demokos/DemoLaporanPengeluaran";
import DemoLaporanCashflow from "../assets/components/demokos/DemoLaporanCashflow";


const DemoLayout = () => {
    const [activePage, setActivePage] = useState({
        page: "dashboard",
        params: null,
    });

    const renderPage = () => {
        switch (activePage.page) {
            case "data-kos":
                return (
                    <DemoDataKos
                        mode="list"
                        setActivePage={setActivePage}
                    />
                );

            case "data-kos-view":
                return (
                    <DemoDataKos
                        mode="view"
                        kos={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "penghuni":
                return <DemoPenghuni setActivePage={setActivePage} />;

            case "penghuni-view":
                return (
                    <DemoPenghuni
                        mode="view"
                        penghuni={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "riwayat":
                return <DemoRiwayat setActivePage={setActivePage} />;

            case "riwayat-view":
                return (
                    <DemoRiwayat
                        mode="view"
                        riwayat={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "penyewa":
                return <DemoPenyewa setActivePage={setActivePage} />;

            case "penyewa-view":
                return (
                    <DemoPenyewa
                        mode="view"
                        penyewa={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "permintaan":
                return <DemoPermintaan setActivePage={setActivePage} />;

            case "permintaan-view":
                return (
                    <DemoPermintaan
                        mode="view"
                        data={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "landing":
                return <DemoLanding setActivePage={setActivePage} />;

            case "landing-view":
                return (
                    <DemoLanding
                        mode="view"
                        data={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "pemasukan":
                return <DemoPemasukan setActivePage={setActivePage} />;

            case "pemasukan-view":
                return (
                    <DemoPemasukan
                        mode="view"
                        data={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "pengeluaran":
                return <DemoPengeluaran setActivePage={setActivePage} />;

            case "pengeluaran-view":
                return (
                    <DemoPengeluaran
                        mode="view"
                        data={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "kategori":
                return <DemoKategori setActivePage={setActivePage} />;

            case "kategori-view":
                return (
                    <DemoKategori
                        mode="view"
                        data={activePage.params}
                        setActivePage={setActivePage}
                    />
                );

            case "cashflow":
                return <DemoCashflow />;

            case "laporan-pemasukan":
                return <DemoLaporanPemasukan />;

            case "laporan-pengeluaran":
                return <DemoLaporanPengeluaran />;

            case "laporan-cashflow":
                return <DemoCashflow />;


            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="demo-root">
            <DemoNavbar />

            <div className="demo-body">
                <DemoSidebar
                    activePage={activePage.page}
                    setActivePage={setActivePage}
                />

                <main className="demo-main">
                    <div className="demo-content">
                        {renderPage()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DemoLayout;
