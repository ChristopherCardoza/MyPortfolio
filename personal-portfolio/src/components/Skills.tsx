import { concepts, publicUrl, skillGroups, skillsSection } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section className="panel skills" id="skills">
      <div className="container">
        <SectionHeading
          kicker={skillsSection.kicker}
          title={skillsSection.title}
          lead={skillsSection.lead}
        />
        <div className="skill-cols">
          {skillGroups.map((group) => (
            <div className="skill-col rv" key={group.title}>
              <h3>
                {group.title}{" "}
                <span>{String(group.items.length).padStart(2, "0")}</span>
              </h3>
              <div className="items">
                {group.items.map((item) => (
                  <div className="item" key={item.name}>
                    <img src={publicUrl(item.icon)} alt="" />
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="concepts rv">
          <b>Concepts</b>
          {concepts.map((concept) => (
            <span key={concept}>{concept}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
