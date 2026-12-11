import { useState } from 'react';
import '../styles/hero.css';

const features = [
    {
        color: 'blue',
        title: 'Consulte les dernières news de ton amoureux(se)',
        screen: 'Accueil'
    },
    {
        color: 'yellow',
        title: 'Plannifiez vos retrouvailles',
        screen: 'Calendrier'
    },
    {
        color: 'pink',
        title: 'Partagez des activités et cadeaux à distance',
        screen: 'Boutique'
    },
    {
        color: 'purple',
        title: 'Créez des souvenirs loin des yeux',
        screen: 'Souvenirs'
    }
];

function Hero() {
    const [selectedScreen, setSelectedScreen] = useState(features[0].screen);
    const [hoveredScreen, setHoveredScreen] = useState(null);
    const [focusedScreen, setFocusedScreen] = useState(null);
    const visibleScreen = hoveredScreen ?? focusedScreen ?? selectedScreen;

    return (
        <section className="hero">
            <div className="container">
                <h1>Découvrez Musubi</h1>

                <p className="hero-description">
                    Notre application arrive bientôt !
                </p>

                <div className="hero-visual">
                    <div className="phone-mockup">
                        <div id="hero-phone-screen" className="phone-screen">
                            {features.map(({ screen }) => (
                                <img
                                    key={screen}
                                    src={`${import.meta.env.BASE_URL}images/hero/Maquette — ${screen} (Mobile).png`}
                                    alt={`Maquette de l’écran ${screen} de Musubi`}
                                    hidden={visibleScreen !== screen}
                                />
                            ))}
                        </div>
                    </div>

                    {features.map(({ color, title, screen }) => (
                        <button
                            key={screen}
                            type="button"
                            className={`feature feature-${color}`}
                            aria-controls="hero-phone-screen"
                            aria-pressed={selectedScreen === screen}
                            onPointerEnter={event => {
                                if (event.pointerType === 'mouse') setHoveredScreen(screen);
                            }}
                            onPointerLeave={() => setHoveredScreen(null)}
                            onFocus={() => setFocusedScreen(screen)}
                            onBlur={() => setFocusedScreen(null)}
                            onClick={() => setSelectedScreen(screen)}
                        >
                            {title}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Hero;
