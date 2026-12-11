import { FaInstagram, FaTiktok } from 'react-icons/fa';

import '../styles/footer.css';

function Footer({ onSignup }) {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">

            <div className="container">

                <div className="footer-content">

                    {/* Identité de Musubi */}

                    <div className="footer-brand">

                        <a href="/" className="footer-logo">
                            <img
                                src={`${import.meta.env.BASE_URL}images/logo%20mascotte%20noir.png`}
                                alt="Musubi – Accueil"
                                width={1603}
                                height={1351}
                            />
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


                    </nav>

                    {/* Téléchargement */}

                    <div className="footer-download">

                        <h3>Sortie de Musubi</h3>

                        <button className="button-primary" type="button" aria-haspopup="dialog" onClick={onSignup}>
                            Me prévenir de sa sortie !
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