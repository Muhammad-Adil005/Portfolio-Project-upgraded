import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/ui/ScrollProgress';
import Preloader from './components/ui/Preloader';
import CustomCursor from './components/ui/CustomCursor';
import SmoothScroll from './components/ui/SmoothScroll';
import VelocityMarquee from './components/ui/VelocityMarquee';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
// Testimonials is kept but not rendered: its quotes are placeholders. Re-add
// <Testimonials /> once you have real, attributable client quotes.
import Certifications from './components/sections/Certifications';
import Faq from './components/sections/Faq';
import Contact from './components/sections/Contact';

/** Huge scroll-velocity text band between sections — solid and outlined words alternate. */
function MarqueeBand({ words, className = '' }) {
  return (
    <div className={`relative overflow-hidden border-y border-fg/[0.07] bg-canvas py-8 sm:py-10 ${className}`}>
      <VelocityMarquee baseVelocity={2}>
        {words.map((w, i) => (
          <span
            key={w}
            className={`display mx-6 flex items-center gap-12 text-[3.2rem] leading-none sm:mx-8 sm:text-[5.5rem] lg:text-[7rem] ${
              i % 2 ? 'text-outline' : 'text-fg'
            }`}
          >
            {w}
            <span className="text-gradient text-[0.5em]">✦</span>
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <CustomCursor />
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-fg focus:shadow-lg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <MarqueeBand words={['Flutter', 'React', 'Node.js', 'PostgreSQL', 'AI Agents']} />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Faq />
        <MarqueeBand words={['Let’s build', 'something', 'great', 'together']} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
