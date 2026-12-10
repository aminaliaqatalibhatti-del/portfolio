import Section from "../Section";
import DefinitionList from "../ui/DefinitionList";
import Entry from "../ui/Entry";
import { education, research, experience, achievements } from "@/lib/data";

export function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((item) => (
        <Entry key={item.degree} title={item.degree} period={item.period}>
          <p>{item.school}{item.result && `. ${item.result}`}.</p>
          {item.coursework.length > 0 && <p className="muted">Relevant: {item.coursework.join(", ")}</p>}
        </Entry>
      ))}
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" title="Research interests" intro={research.statement}>
      <DefinitionList rows={research.interests.map((interest) => ({
        term: interest.area,
        description: interest.note,
      }))} />
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((item) => (
        <Entry key={item.role} title={`${item.role}, ${item.org}`} period={item.period}>
          <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </Entry>
      ))}
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements & certifications">
      <table className="table">
        <thead><tr><th scope="col">Achievement</th><th scope="col">Type</th><th scope="col">Date</th></tr></thead>
        <tbody>{achievements.map(a => (
          <tr key={a.title}><td><strong>{a.title}</strong><br /><span className="muted">{a.by}{a.note ? `. ${a.note}` : ""}</span></td><td>{a.kind}</td><td>{a.date}</td></tr>
        ))}</tbody>
      </table>
    </Section>
  );
}
