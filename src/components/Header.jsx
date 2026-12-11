import '../styles/header.css';

function Header({ onSignup }) {
    return (
        <header className="header">
            <div className="container header-content">

                <a href="/" className="header-logo">
                    Musubi
                </a>

                <button className="button-primary" type="button" aria-haspopup="dialog" onClick={onSignup}>
                    Découvrir l'application
                </button>

            </div>
        </header>
    );
}

export default Header;