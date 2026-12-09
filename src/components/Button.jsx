import Button from './Button.jsx';
import '../styles/header.css';

function Header({ onOpenModal }) {

    return (
        <header className="header">
            <div className="container header-content">

                <a href="/" className="header-logo">
                    Musubi
                </a>

                <Button onClick={onOpenModal}>
                    Je m'inscris
                </Button>

            </div>
        </header>
    );
}

export default Header;