import { useEffect, useRef } from 'react';
import '../styles/modal.css';

function RegistrationModal({ isOpen, onClose }) {

    const dialogRef = useRef(null);

    useEffect(() => {

        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        }

        if (!isOpen && dialog.open) {
            dialog.close();
        }

    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            className="registration-modal"
            onClose={onClose}
            aria-labelledby="modal-title"
        >

            <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Fermer le formulaire"
            >
                ×
            </button>

            <h2 id="modal-title">
                Rejoignez Musubi
            </h2>

            <p className="modal-description">
                Soyez parmi les premières personnes
                informées du lancement de Musubi.
            </p>

            <form className="registration-form">

                <div className="form-group">
                    <label htmlFor="firstname">
                        Prénom
                    </label>

                    <input
                        type="text"
                        id="firstname"
                        name="firstname"
                        autoComplete="given-name"
                        placeholder="Votre prénom"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="lastname">
                        Nom
                    </label>

                    <input
                        type="text"
                        id="lastname"
                        name="lastname"
                        autoComplete="family-name"
                        placeholder="Votre nom"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">
                        Adresse e-mail
                    </label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        placeholder="exemple@email.fr"
                        required
                    />
                </div>

                <label className="form-consent">
                    <input
                        type="checkbox"
                        name="consent"
                        required
                    />

                    <span>
                        Je souhaite être informé(e)
                        du lancement de Musubi.
                    </span>
                </label>

                <button
                    className="button-primary"
                    type="submit"
                    disabled
                >
                    Je m'inscris
                </button>

            </form>

        </dialog>
    );
}

export default RegistrationModal;