import '../styles/hero.css';

function Hero() {
    return (
        <section className="hero">
            <div className="container">
                <h1>Découvrez Musubi</h1>
                <p className="hero-description">
                    Notre application arrive bientôt !
                </p>

                <img
                    className="hero-visual"
                    src={`${import.meta.env.BASE_URL}images/bfc42d853267bdca0cdb1eeaf994f83a.jpg`}
                    alt="Deux personnes côte à côte, chacune avec un fil rouge noué à un doigt"
                    width={1200}
                    height={1595}
                    fetchPriority="high"
                />
            </div>
        </section>
    );
}

export default Hero;
