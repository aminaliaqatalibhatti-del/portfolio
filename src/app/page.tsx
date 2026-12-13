import Navbar           from "@/components/layout/Navbar";
import Footer           from "@/components/layout/Footer";
import SideLinks        from "@/components/layout/SideLinks";
import AmbientGlow      from "@/components/ui/AmbientGlow";
import BackgroundCanvas from "@/components/ui/BackgroundCanvas";
import Hero             from "@/components/sections/Hero/index";
import About            from "@/components/sections/About";
import Experience       from "@/components/sections/Experience";
import Education        from "@/components/sections/Education";
import Skills           from "@/components/sections/Skills";
import Projects         from "@/components/sections/Projects";
import Certifications   from "@/components/sections/Certifications";
import BeyondTechnology from "@/components/sections/BeyondTechnology";
import ResearchInterests from "@/components/sections/ResearchInterests";
import Contact          from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]
                   focus:px-4 focus:py-2 focus:bg-[#C9A96E] focus:text-[#09090E] focus:rounded-lg
                   focus:font-semibold focus:text-sm focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* ── Global background layers ── */}
      <BackgroundCanvas />
      <AmbientGlow />

      <Navbar />
      <SideLinks />

      <main id="main-content" tabIndex={-1}>

        {/* Hero — own internal background */}
        <Hero />

        <div aria-hidden="true" className="section-divider" />

        {/* About — topographic contour lines */}
        <div className="bg-topo">
          <About />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Experience — circuit board traces */}
        <div className="bg-circuit">
          <Experience />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Skills — geometric hexagons */}
        <div className="bg-hex">
          <Skills />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Projects — floating particles */}
        <div className="bg-particles">
          <Projects />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Education — diagonal ruled lines */}
        <div className="bg-ruled">
          <Education />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Research Interests — academic interests only */}
        <div className="bg-constellation">
          <ResearchInterests />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Certifications — constellation map */}
        <div className="bg-constellation">
          <Certifications />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Beyond Technology — secondary, topographic lines */}
        <div className="bg-topo">
          <BeyondTechnology />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Contact — light rays */}
        <div className="bg-rays">
          <Contact />
        </div>

      </main>

      <Footer />
    </>
  );
}
