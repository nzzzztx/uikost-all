import logoIcon from "../../img/logofix.png";

const DemoNavbar = () => {
    return (
        <header className="demo-navbar">
            <div className="navbar-left">
                <div className="navbar-logo">
                    <img src={logoIcon} alt="logo" />
                    <span className="logo-text">Kos Manager</span>
                </div>
            </div>

            <div className="navbar-right">
                <div className="avatar">MG</div>
            </div>
        </header>
    );
};

export default DemoNavbar;
