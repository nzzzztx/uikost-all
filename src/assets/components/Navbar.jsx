import { NavLink } from "react-router-dom";
import { useState } from "react";
import "../css/navbar.css";
import logoIcon from "../img/logo.png";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="navbar-container">

                <div className="navbar-logo">
                    <img src={logoIcon} alt="Kos Manager" />
                    <span className="logo-text"></span>
                </div>

                <nav className={`navbar-menu ${open ? "active" : ""}`}>
                    <a href="#hero" className="nav-link" onClick={() => setOpen(false)}>Beranda</a>
                    <a href="#about" className="nav-link" onClick={() => setOpen(false)}>About</a>
                    <a href="#lokasi" className="nav-link" onClick={() => setOpen(false)}>Lokasi</a>
                    <a href="#fitur" className="nav-link" onClick={() => setOpen(false)}>Fitur</a>
                    <a href="#harga" className="nav-link" onClick={() => setOpen(false)}>Harga</a>
                    <a href="#faq" className="nav-link" onClick={() => setOpen(false)}>FAQ</a>
                </nav>

                <div className="navbar-action">
                    <a
                        href="/admin/register"
                        className="btn-primary-nav"
                    >
                        Register
                    </a>
                </div>

                <button
                    className={`nav-toggle ${open ? "active" : ""}`}
                    onClick={() => setOpen(!open)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>
        </header>
    );
};

export default Navbar;
