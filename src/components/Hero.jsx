import '../styles/hero.css';

function Hero() {

    const features = [
        { id: 1, title: 'Fonctionnalité 1', color: 'blue' },
        { id: 2, title: 'Fonctionnalité 2', color: 'yellow' },
        { id: 3, title: 'Fonctionnalité 3', color: 'pink' },
        { id: 4, title: 'Fonctionnalité 4', color: 'purple' }
    ];

    return (
        <section className="hero">
            <div className="container">

                <h1>Découvrez Musubi</h1>

                <p className="hero-description">
                    Notre application arrive bientôt !
                </p>

                <div className="hero-visual">

                    <div className="phone-mockup">
                        <div className="phone-screen">
                            <span>Musubi</span>
                        </div>
                    </div>

                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className={`feature feature-${feature.color}`}
                        >
                            {feature.title}
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Hero;