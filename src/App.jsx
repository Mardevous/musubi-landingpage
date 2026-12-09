import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Concept from './components/Concept.jsx';
import VideoSection from './components/VideoSection.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';

function App() {
    return (
        <>
            <Header />

            <main>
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