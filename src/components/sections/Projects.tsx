import Section from "../Section";
import DefinitionList from "../ui/DefinitionList";
import LinkGroup from "../ui/LinkGroup";
import TagList from "../ui/TagList";
import { projects, moreProjects } from "@/lib/data";
export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Open a project for the problem, approach and architecture behind it.">
      {projects.map((p, i) => (
        <details key={p.id} id={p.id} className="project" open={i === 0}>
          <summary>
            <span className="p-title">{p.title}</span>
            <span className="p-meta">{p.year}, {p.status.toLowerCase()}</span>
            <span className="p-sum">{p.summary}</span>
          </summary>
          <dl className="spec">
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Problem</dt><dd>{p.problem}</dd></div>
            <div><dt>Approach</dt><dd>{p.approach}</dd></div>
            {p.architecture && <div><dt>Architecture</dt><dd><ul>{p.architecture.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>}
            <div><dt>Functionality</dt><dd><ul>{p.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></dd></div>
            {p.data && <div><dt>Data model</dt><dd>{p.data}</dd></div>}
            {p.challenges && <div><dt>Challenges</dt><dd>{p.challenges.map((challenge) => <p key={challenge.challenge}>{challenge.challenge} {challenge.solution}</p>)}</dd></div>}
            <div><dt>Stack</dt><dd><TagList items={p.stack} /></dd></div>
          </dl>
          {(p.github || p.live) && (
            <LinkGroup links={[
              ...(p.github ? [{ href: p.github, label: "Source on GitHub" }] : []),
              ...(p.live ? [{ href: p.live, label: "Open live app" }] : []),
            ]} />
          )}
        </details>
      ))}
      <h3 className="more-h">Additional projects</h3>
      <DefinitionList rows={moreProjects.map((project) => ({
        term: project.title,
        description: <>
          {project.note}. {project.stack}.{" "}
          {project.github && <a href={project.github}>Source</a>}
          {project.live && <>{project.github && " "}<a href={project.live}>Live</a></>}
        </>,
      }))} />
    </Section>
  );
}
