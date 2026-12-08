import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";

export function About() {
  const highlights = [
    ["~5 years", "Production experience"],
    ["3 domains", "Shipping, fintech, finance"],
    ["End to end", "Requirements to production"],
  ];
  const facts = [
    ["Location", profile.location],
    ["Availability", profile.availability],
    ["Work preferences", profile.workPreferences],
  ];

  return (
    <section id="about" className="section-shell">
      <Reveal>
        <p className="eyebrow">01 / About</p>
        <div className="mt-4 grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <h2 className="section-title">
              Frontend engineering grounded in ownership.
            </h2>
            <p className="text-muted mt-6 max-w-2xl text-lg leading-8">
              Results-driven React.js and frontend developer with strong
              expertise in React.js, JavaScript (ES6+), TypeScript, and Redux. I
              build reusable component libraries, integrate REST APIs, and
              create clear state management from requirements through
              production.
            </p>
          </div>
          <dl className="grid gap-3">
            {facts.map(([label, value]) => (
              <div key={label} className="surface-row">
                <dt className="text-muted text-xs font-medium tracking-[0.16em] uppercase">
                  {label}
                </dt>
                <dd className="text-foreground mt-1 text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {highlights.map(([value, label]) => (
            <div key={label} className="metric-card">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
