import Hero from "./Hero";
import Particles from "./Particles";
import CustomCursor from "./CustomCursor";
import FilmGrain from "./FilmGrain";
import SectionDivider from "./SectionDivider";
import About from "./About";
import Skills from "./Skills";
import P from "./P";
import Contact from "./Contact";
import Footer from "./Footer";

export default function MainSite() {
  return (
    <div className="relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-[#c8a96e] focus:text-black focus:rounded-lg focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Particles />
      <FilmGrain />
      <CustomCursor />
      <main id="main-content">
        <Hero />
        <SectionDivider />
        <About />
        <Skills />
        <P />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
