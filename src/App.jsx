import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Concept from './components/Concept.jsx';
import VideoSection from './components/VideoSection.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';

function App() {
    return (
        <>

        <a href="#main-content" className="skip-link">
            Aller au contenu principal
        </a>
            <Header />
            
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <Concept />
                <VideoSection />
                <Download />

            </main>

            <Footer />
        </>
    );
}

export default App;