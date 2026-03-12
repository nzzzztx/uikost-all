import "../css/footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <p>
                    © {new Date().getFullYear()} <strong>KosManager.com</strong>. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
