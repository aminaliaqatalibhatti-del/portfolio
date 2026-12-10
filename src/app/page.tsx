import { personal, about, nav } from "@/lib/data";
import Section from "@/components/Section";
import LinkGroup from "@/components/ui/LinkGroup";
import DefinitionList from "@/components/ui/DefinitionList";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import { Education, Research, Experience, Achievements } from "@/components/sections/Record";

export default function Home() {
  return (
    <div className="shell">
      <a href="#main" className="skip">Skip to content</a>
      <header className="side">
        <p className="name"><a href="#overview">{personal.name}</a></p>
        <nav aria-label="Sections"><ul>{nav.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></nav>
        <a className="cv" href={personal.cv} download>Download CV (PDF)</a>
      </header>
      <main id="main">
        <section id="overview" className="section overview" aria-label="Overview">
          <h1>{personal.name}</h1>
          <p className="roles">{personal.roles.join(". ")}.</p>
          <p className="lede">{personal.summary}</p>
          <LinkGroup links={[
            { href: "#projects", label: "See projects" },
            { href: personal.github, label: "GitHub" },
            { href: personal.cv, label: "Download CV", download: true },
          ]} />
        </section>
        <Section id="about" title="About">{about.map(p => <p key={p.slice(0, 20)}>{p}</p>)}</Section>
        <Skills /><Projects /><Education /><Research /><Experience /><Achievements />
        <Section id="contact" title="Contact" intro="I am open to research assistantships, internships and graduate study conversations.">
          <DefinitionList rows={[
            { term: "Email", description: <a href={`mailto:${personal.email}`}>{personal.email}</a> },
            { term: "LinkedIn", description: <a href={personal.linkedin}>amina-liaqat</a> },
            { term: "GitHub", description: <a href={personal.github}>aminaliaqatalibhatti-del</a> },
            { term: "Location", description: personal.location },
            { term: "Languages", description: personal.languages },
          ]} />
        </Section>
        <footer className="foot">Built with Next.js. Content last reviewed December 2026.</footer>
      </main>
    </div>
  );
}
