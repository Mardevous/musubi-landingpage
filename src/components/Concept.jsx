import useScrollReveal from '../hooks/useScrollReveal.js';
import '../styles/concept.css';

function Concept() {

    const { elementRef, isVisible } = useScrollReveal();

    return (
        <section 
        id="Concept"
        ref={elementRef}
        className={`concept scroll-reveal ${isVisible ? 'visible' : ''}`}
        >

            <div className="container concept-content">

                <div className="concept-text">

                    <span className="concept-label">
                        Notre concept
                    </span>

                    <h2>Qu'est-ce que Musubi ?</h2>

                    <p>
                        Découvrez prochainement notre application
                        et les fonctionnalités que nous préparons
                        pour vous.
                    </p>

                    <a href="#video" className="button-primary">
                        En savoir plus
                    </a>

                </div>

                <img
                    className="concept-visual"
                    src={`${import.meta.env.BASE_URL}images/bfc42d853267bdca0cdb1eeaf994f83a.jpg`}
                    alt="Deux personnes côte à côte, chacune avec un fil rouge noué à un doigt"
                    width={1200}
                    height={1595}
                    loading="lazy"
                />

            </div>
        </section>
    );
}

export default Concept;