import Button from './Button.jsx';
import '../styles/concept.css';

function Concept({ onOpenModal }) {
    return (
        <section className="concept" id="concept">
            <div className="container concept-content">

                <div className="concept-text">

                    <span className="concept-label">
                        Notre concept
                    </span>

                    <h2>
                        Qu'est-ce que Musubi ?
                    </h2>

                    <p>
                        Découvrez prochainement notre application
                        et les fonctionnalités que nous préparons
                        pour vous.
                    </p>

                    <Button onClick={onOpenModal}>
                        Je m'inscris
                    </Button>

                </div>

                <div className="concept-visual">
                    <span>Future illustration</span>
                </div>

            </div>
        </section>
    );
}

export default Concept;