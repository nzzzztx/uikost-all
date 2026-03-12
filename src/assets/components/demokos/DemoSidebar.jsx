import { useState } from "react";

import homeIcon from "../../icons/home.png";
import grafikIcon from "../../icons/grafik.png";
import settingIcon from "../../icons/settings.png";
import customerIcon from "../../icons/customer.png";
import historyIcon from "../../icons/history.png";
import keuanganIcon from "../../icons/keuangan.png";
import mailIcon from "../../icons/mail.png";

const menu = [
    {
        title: "Dashboard",
        key: "dashboard",
        single: true,
        icon: homeIcon,
    },
    {
        title: "Laporan Keuangan",
        icon: keuanganIcon,
        items: [
            { label: "Laporan Cashflow", key: "laporan-cashflow" },
            { label: "Laporan Pengeluaran", key: "laporan-pengeluaran" },
            { label: "Laporan Pemasukan", key: "laporan-pemasukan" },
        ],
    },
    {
        title: "Kelola Data Keuangan",
        icon: grafikIcon,
        items: [
            { label: "Data Cashflow", key: "cashflow" },
            { label: "Data Kategori", key: "kategori" },
            { label: "Data Pengeluaran", key: "pengeluaran" },
            { label: "Data Pemasukan", key: "pemasukan" },
        ],
    },
    {
        title: "Kelola Data Kosan",
        icon: homeIcon,
        items: [{ label: "Data Kosan", key: "data-kos" }],
    },
    {
        title: "Kelola Data Penghuni",
        icon: customerIcon,
        items: [{ label: "Data Penghuni", key: "penghuni" }],
    },
    {
        title: "Kelola Daftar Penyewaan",
        icon: historyIcon,
        items: [
            { label: "Riwayat Penyewa", key: "riwayat" },
            { label: "Kelola Penyewa", key: "penyewa" },
        ],
    },
    {
        title: "Kelola Data Permintaan Sewa",
        icon: mailIcon,
        items: [{ label: "Data Permintaan Sewa", key: "permintaan" }],
    },
    {
        title: "Kelola Pengaturan",
        icon: settingIcon,
        items: [{ label: "Pengaturan Landing Kos", key: "landing" }],
    },
];

const DemoSidebar = ({ activePage, setActivePage }) => {
    const [open, setOpen] = useState(null);

    return (
        <aside className="demo-sidebar">
            {menu.map((m, i) => {
                const isOpen = open === i;

                return (
                    <div key={i} className="menu-group">
                        <div
                            className={`menu-title ${activePage === m.key ? "active" : ""}`}
                            onClick={() => {
                                if (m.single) {
                                    setActivePage({
                                        page: m.key,
                                        params: null,
                                    });
                                } else {
                                    setOpen(isOpen ? null : i);
                                }
                            }}
                        >
                            <img src={m.icon} className="menu-icon" />
                            <span className="menu-text">{m.title}</span>

                            {!m.single && (
                                <span className={`chevron ${isOpen ? "open" : ""}`}>▾</span>
                            )}
                        </div>

                        {m.items && isOpen && (
                            <div className="menu-items">
                                {m.items.map((item) => (
                                    <div
                                        key={item.key}
                                        className={`menu-item ${activePage === item.key ? "active" : ""
                                            }`}
                                        onClick={() =>
                                            setActivePage({
                                                page: item.key,
                                                params: null,
                                            })
                                        }
                                    >
                                        {item.label}
                                        {item.key === "data-permintaan" && (
                                            <span className="badge">1</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </aside>
    );
};

export default DemoSidebar;
