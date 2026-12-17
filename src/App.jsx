import { useState } from 'react';
import IntroLoader from './components/IntroLoader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Process from './components/Process.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [heroStart, setHeroStart] = useState(false);

  return (
    <>
      {/* Nav + Hero are always rendered underneath the intro overlay (not
          conditionally mounted) so there is zero layout shift / pop-in once
          the overlay fades away — the page was ready the whole time. */}
      <Nav />
      <main>
        <Hero start={heroStart} />
        <Projects />
        <Process />
        <About />
      </main>
      <Footer />

      <IntroLoader onComplete={() => setHeroStart(true)} />
    </>
  );
}
