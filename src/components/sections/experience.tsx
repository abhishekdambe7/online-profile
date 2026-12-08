import { Reveal } from "@/components/ui/reveal";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <p className="eyebrow">02 / Experience</p>
        <h2 className="section-title mt-4">
          Building across the enterprise stack.
        </h2>
      </Reveal>
      <div className="mt-10">
        {experiences.map((item, index) => (
          <Reveal key={`${item.company}-${item.dates}`} delay={index * 0.08}>
            <article className="timeline-item">
              <div className="timeline-marker" aria-hidden="true" />
              <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
                <div>
                  <p className="text-accent font-mono text-xs">{item.dates}</p>
                  <h3 className="mt-2 text-xl font-semibold">{item.role}</h3>
                  <p className="text-muted mt-1 text-sm">
                    {item.company} · {item.location}
                  </p>
                </div>
                <div>
                  <ul className="space-y-3">
                    {item.summary.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-muted flex gap-3 text-sm leading-7"
                      >
                        <span className="bg-accent mt-[11px] h-1 w-1 shrink-0 rounded-full" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
