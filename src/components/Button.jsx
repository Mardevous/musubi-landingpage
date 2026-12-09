import '../styles/button.css';

function Button({ children, onClick }) {
    return (
        <button
            className="button-primary"
            type="button"
            onClick={onClick}
        >
            {children}
        </button>
    );
}

export default Button;