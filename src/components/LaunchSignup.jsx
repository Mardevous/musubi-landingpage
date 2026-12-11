import '../styles/launch-signup.css';

const endpoint = import.meta.env.VITE_LAUNCH_SIGNUP_URL || '';
const ready = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint);

export default function LaunchSignup({ dialogRef }) {
    return (
        <dialog ref={dialogRef} className="launch-signup" aria-labelledby="launch-signup-title">
            <form method="dialog" className="launch-signup-close">
                <button type="submit" aria-label="Fermer">×</button>
            </form>

            <h2 id="launch-signup-title">Me prévenir de sa sortie !</h2>
            <p id="launch-signup-purpose">
                Ton adresse e-mail servira uniquement à te prévenir de la sortie de Musubi.
            </p>

            <form
                className="launch-signup-form"
                action={ready ? endpoint : undefined}
                method="post"
                onSubmit={event => {
                    if (!ready) event.preventDefault();
                }}
            >
                <label htmlFor="launch-email">Adresse e-mail</label>
                <input
                    id="launch-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-describedby="launch-signup-purpose"
                    maxLength={254}
                    required
                    disabled={!ready}
                />
                {!ready && <p role="status">Les inscriptions ouvriront bientôt.</p>}
                <button className="button-primary" type="submit" disabled={!ready}>
                    M’inscrire
                </button>
            </form>
        </dialog>
    );
}
