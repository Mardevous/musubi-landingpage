import useScrollReveal from '../hooks/useScrollReveal.js';
import '../styles/download.css';

function Download() {

    const { elementRef, isVisible } = useScrollReveal();

    return (
        <section
            id="download"
            ref={elementRef}
            className={`download scroll-reveal ${isVisible ? 'visible' : ''}`}
        >
            <div className="container download-content">

                <div className="download-visual">

                    <div className="download-phone">

                        <div className="download-screen">
                            <span>Musubi</span>
                        </div>

                    </div>

                </div>

                <div className="download-text">

                    <span className="download-label">
                        Bientôt disponible
                    </span>

                    <h2>
                        Emportez Musubi partout avec vous.
                    </h2>

                    <p>
                        Retrouvez prochainement notre application
                        sur iOS et Android.
                    </p>

                    <div className="store-buttons">

                        <button
                            className="store-button"
                            type="button"
                            disabled
                        >
                            <span>Bientôt sur</span>
                            <strong>App Store</strong>
                        </button>

                        <button
                            className="store-button"
                            type="button"
                            disabled
                        >
                            <span>Bientôt sur</span>
                            <strong>Google Play</strong>
                        </button>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default Download;