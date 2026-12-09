import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';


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
      </main>
   </main>
   </>
  );
}

export default App;