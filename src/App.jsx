import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Concept from './components/Concept.jsx';
import VideoSection from './components/VideoSection.jsx';
import Download from './components/Download.jsx';


function App() {

  return (
    <>

  <Header />

   <main className="container">
    <h1 style={{ color: 'var(--primary)'}}>
      Musubi
    </h1>
    <main>
      <Hero />
      <Concept />
      <VideoSection />
      <Download />
      </main>
   </main>
   </>
  );
}

export default App;