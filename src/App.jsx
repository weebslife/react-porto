import './App.css';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MobileNavbar from './components/MobileNavbar';
import Home from './pages/Home';
import About from './pages/About';
import Project from './pages/Project';
import Contact from './pages/Contact';
import AnimatedGreeting from './components/AnimatedGreeting';

function App() {

  const [showGreeting, setShowGreeting] = useState(true);

    useEffect(() => {
      if (showGreeting) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }

      return () => {
        document.body.style.overflow = 'auto';
      };
    }, [showGreeting]);

    useEffect(() => {
      const timeout = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' }); 
      }, 10);

      return () => clearTimeout(timeout);
    }, []);





  return (
    <>
      {showGreeting && <AnimatedGreeting onFinish={() => setShowGreeting(false)} />}
      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="projects">
          <Project />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>

      <MobileNavbar />
    </>
  );
}

export default App;
