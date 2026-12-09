import { useState } from 'react';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Concept from './components/Concept.jsx';
import VideoSection from './components/VideoSection.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';
import RegistrationModal from './components/RegistrationModal.jsx';

function App() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    function openModal() {
        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
    }

    return (
        <>
            <Header onOpenModal={openModal} />

            <main>
                <Hero />
                <Concept onOpenModal={openModal} />
                <VideoSection />
                <Download />
            </main>

            <Footer onOpenModal={openModal} />

            <RegistrationModal
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </>
    );
}

export default App;