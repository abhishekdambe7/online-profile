import { Reveal } from "@/components/ui/reveal";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-shell">
      <Reveal>
        <p className="eyebrow">03 / Skills</p>
        <h2 className="section-title mt-4">
          A focused modern frontend toolkit.
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={(index % 2) * 0.06}>
            <div className="skill-card">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
