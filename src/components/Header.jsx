import Button from './Button.jsx';
import '../styles/header.css';

function Header() {
    return (
        <header className="header">
            <div className="container header-content">

                <a href="/" className="header-logo">
                    Musubi
                </a>

                <Button>
                    Je souhaite être recontacté(e)
                </Button>

            </div>
        </header>
    );
}

export default Header;