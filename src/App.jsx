import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Programs from './components/Programs';
import Gallery from './components/Gallery';
// import Team from './components/Team';        // ⬅️ NEW
import Donate from './components/Donate';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Programs />
        <Gallery />
        {/* <Team />          ⬅️ NEW */}
        <Donate />
        <Contact />
      </main>
      <Footer />
    </>
  );
}