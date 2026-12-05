"use client";

interface ExperienceItem {
  title: string;
  role: string;
  period: string;
  logo: string;
}

const experienceData: ExperienceItem[] = [
  {
    title: "Lumnaire",
    role: "Web Developer",
    period: "2026 — Present",
    logo: "/Lumnaire.jpeg",
  },
  {
    title: "DICT Regional Philippine Startup Challenge - Pitching Competition",
    role: "Representative",
    period: "2026",
    logo: "/PSC.jpg",
  },
  {
    title: "PSITS Regional Convention",
    role: "MySQL Representative | Sultan Kudarat State University - Isulan Campus",
    period: "2026",
    logo: "/PSITSLOGO.jpg",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="max-w-[1000px] mx-auto px-6">
        <h2 className="font-[family-name:var(--font-sans)] text-[1.3rem] font-semibold mb-10 tracking-tight relative inline-block">
          Experience
          <span className="absolute -bottom-2 left-0 w-12 h-[3px] bg-[var(--color-accent)] rounded-full" />
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          {experienceData.map((item, i) => (
            <div
              key={item.title}
              className="card flex items-start gap-4 relative edu-card-hover"
              style={{ transitionDelay: `${0.1 * (i + 1)}s` }}
            >
              <div className="edu-glow" />
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-accent-light)] text-[var(--color-accent)] border border-[var(--color-accent-mid)] flex-shrink-0 overflow-hidden transition-all duration-200 edu-icon-hover">
                <img src={item.logo} alt={item.title} className="w-full h-full object-cover object-center block" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-[family-name:var(--font-sans)] text-[1rem] font-semibold mb-1">
                  {item.title}
                </h3>
                <p className="text-[0.85rem] text-[var(--color-text-muted)] tracking-tight">
                  {item.role}
                </p>
                <p className="text-[0.85rem] text-[var(--color-text-muted)] mt-0.5">
                  {item.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
