import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { education, certifications } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="section-shell">
      <Reveal>
        <p className="eyebrow">05 / Education</p>
        <h2 className="section-title mt-4">Academic foundation.</h2>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...education, ...certifications].map((item) => (
          <Reveal key={item.degree}>
            <article className="education-card">
              {item.degree.includes("Certificate") ? (
                <Award className="text-accent" size={22} />
              ) : (
                <GraduationCap className="text-accent" size={22} />
              )}
              <p className="text-muted mt-5 font-mono text-xs">{item.period}</p>
              <h3 className="mt-2 font-semibold">{item.degree}</h3>
              <p className="text-muted mt-2 text-sm">{item.institution}</p>
              <p className="text-accent mt-4 text-sm">{item.grade}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
