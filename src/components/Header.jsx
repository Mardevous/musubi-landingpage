import '../styles/header.css';

function Header() {
    return (
        <header className="header">
            <div className="container header-content">

                <a href="/" className="header-logo">
                    Musubi
                </a>

                <a href="#download" className="button-primary">
                    Découvrir l'application
                </a>

            </div>
        </header>
    );
}

export default Header;