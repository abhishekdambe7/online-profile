import { Blocks, Gauge, Accessibility, Users, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const principles = [
  {
    icon: Blocks,
    title: "Clean architecture",
    text: "Clear boundaries, predictable state, and components built for change.",
  },
  {
    icon: Gauge,
    title: "Performance by default",
    text: "Fast rendering, deliberate loading, and measured bundle impact.",
  },
  {
    icon: Accessibility,
    title: "Accessible experiences",
    text: "Semantic markup, keyboard flows, and AA-conscious interaction design.",
  },
  {
    icon: Users,
    title: "Team-oriented delivery",
    text: "Close collaboration with backend, QA, product, and business stakeholders.",
  },
  {
    icon: Sparkles,
    title: "AI-assisted workflow",
    text: "Use modern tools to accelerate exploration while preserving engineering judgment.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="section-shell">
      <Reveal>
        <p className="eyebrow">06 / How I work</p>
        <h2 className="section-title mt-4">Engineering philosophy.</h2>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <article className="philosophy-card">
              <item.icon size={21} className="text-accent" />
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="text-muted mt-2 text-sm leading-6">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
