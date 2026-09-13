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
import Leadership       from "@/components/sections/Leadership";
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

      {/* ── Global background layers (z-0) ── */}
      <BackgroundCanvas />
      <AmbientGlow />

      <Navbar />
      <SideLinks />

      <main id="main-content" tabIndex={-1}>
        {/* Hero — no extra texture, handled internally */}
        <Hero />

        <div aria-hidden="true" className="section-divider" />

        {/* About — dot grid */}
        <div className="bg-dots">
          <About />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Experience — diagonal lines */}
        <div className="bg-lines">
          <Experience />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Skills — gold mesh */}
        <div className="bg-mesh">
          <Skills />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Projects — lavender grid */}
        <div className="bg-grid">
          <Projects />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Education — dot grid */}
        <div className="bg-dots">
          <Education />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Certifications — mesh */}
        <div className="bg-mesh">
          <Certifications />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Leadership — diagonal lines */}
        <div className="bg-lines">
          <Leadership />
        </div>

        <div aria-hidden="true" className="section-divider" />

        {/* Contact — lavender grid */}
        <div className="bg-grid">
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  );
}
