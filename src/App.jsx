import './App.css';
import Navbar from './components/Navbar';
import MobileNavbar from './components/MobileNavbar';
import Home from './pages/Home';
import About from './pages/About';
import Project from './pages/Project';
import Contact from './pages/Contact';
import AnimatedGreeting from './components/AnimatedGreeting';

function App() {
  return (
    <>
      <AnimatedGreeting />
      <div className='min-h-screen relative bg-white dark:bg-gray-900 overflow-auto'>
        <Navbar />
        <main className="scroll-smooth">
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
      </div>
    </>
  );
}

export default App;