import {
    FaInstagram,
    FaTiktok,
    FaApple,
    FaGooglePlay
} from 'react-icons/fa';

import '../styles/footer.css';

function Footer({ onOpenModal }) {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">

            <div className="container">

                <div className="footer-content">

                    {/* Identité de Musubi */}

                    <div className="footer-brand">

                        <a href="/" className="footer-logo">
                            Musubi
                        </a>

                        <p>
                            Retrouvez-nous sur nos réseaux sociaux.
                        </p>

                        <div className="footer-socials">

                            <button
                                type="button"
                                aria-label="Instagram, bientôt disponible"
                                disabled
                            >
                                <FaInstagram />
                            </button>

                            <button
                                type="button"
                                aria-label="TikTok, bientôt disponible"
                                disabled
                            >
                                <FaTiktok />
                            </button>

                        </div>

                    </div>

                    {/* Navigation */}

                    <nav
                        className="footer-navigation"
                        aria-label="Navigation de pied de page"
                    >

                        <h3>Navigation</h3>

                        <a href="#concept">
                            Notre concept
                        </a>

                        <a href="#video">
                            Présentation vidéo
                        </a>

                        <a href="#download">
                            Téléchargement
                        </a>

                        <button
                        type="button"
                        className="footer-register"
                        onClick={onOpenModal}
                        >Inscription</button>

                    </nav>

                    {/* Téléchargement */}

                    <div className="footer-download">

                        <h3>Téléchargement</h3>

                        <button
                            className="footer-store"
                            type="button"
                            disabled
                        >
                            <FaApple />
                            App Store
                        </button>

                        <button
                            className="footer-store"
                            type="button"
                            disabled
                        >
                            <FaGooglePlay />
                            Google Play
                        </button>

                    </div>

                </div>

                {/* Informations légales */}

                <div className="footer-bottom">

                    <p>
                        © {currentYear} Musubi.
                        Tous droits réservés.
                    </p>

                    <div className="footer-legal">
                        <span>Mentions légales</span>
                        <span>Confidentialité</span>
                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;