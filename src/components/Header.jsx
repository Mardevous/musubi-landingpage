import '../styles/header.css';

function Header({ onSignup }) {
    return (
        <header className="header">
            <div className="container header-content">

                <a href="/" className="header-logo">
                    <img
                        src={`${import.meta.env.BASE_URL}images/logo%20mascotte%20noir.png`}
                        alt="Musubi – Accueil"
                        width={1603}
                        height={1351}
                    />
                </a>

                <button className="button-primary" type="button" aria-haspopup="dialog" onClick={onSignup}>
                    Découvrir l'application
                </button>

            </div>
        </header>
    );
}

export default Header;