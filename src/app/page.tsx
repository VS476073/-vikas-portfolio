import CtaBand from "../components/CtaBand";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import TechMarquee from "../components/TechMarquee";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-[16px] bg-violet px-4 py-2 text-dusk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <TechMarquee />
        <Skills />
        <Projects />
        <CtaBand />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
