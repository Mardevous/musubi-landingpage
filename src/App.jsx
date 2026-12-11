import { useRef } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Concept from './components/Concept.jsx';
import VideoSection from './components/VideoSection.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';

import LaunchSignup from './components/LaunchSignup.jsx';

function App() {
    const signupDialog = useRef(null);
    const openSignup = () => signupDialog.current.showModal();
    return (
        <>

        <a href="#main-content" className="skip-link">
            Aller au contenu principal
        </a>
            <Header onSignup={openSignup} />
            
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <Concept />
                <VideoSection />
                <Download onSignup={openSignup} />

            </main>

            <Footer onSignup={openSignup} />
            <LaunchSignup dialogRef={signupDialog} />
        </>
    );
}

export default App;