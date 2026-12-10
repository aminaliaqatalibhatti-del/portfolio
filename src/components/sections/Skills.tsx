import Section from "../Section";
import DefinitionList from "../ui/DefinitionList";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Each skill is listed with where I have actually used it.">
      {skills.map((group) => (
        <div key={group.group} className="skill-group">
          <h3>{group.group}</h3>
          <DefinitionList rows={group.items.map((skill) => ({
            term: skill.name,
            description: skill.context,
          }))} />
        </div>
      ))}
    </Section>
  );
}
