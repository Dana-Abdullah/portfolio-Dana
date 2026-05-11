import { portfolioData } from "@/data/portfolioData";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-zinc-200/70 py-14 sm:py-18">
      <div className="grid gap-8 sm:grid-cols-[180px_1fr] sm:gap-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
          Experience
        </h2>
        <div className="space-y-10">
          {portfolioData.experiences.map((experience) => (
            <article key={`${experience.role}-${experience.company}`} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-zinc-900">{experience.role}</h3>
                <p className="text-sm text-zinc-600">
                  {experience.company} | {experience.period} | {experience.location}
                </p>
              </div>
              <ul className="space-y-2 text-zinc-700">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex gap-3 leading-7">
                    <span className="mt-3 h-1.5 w-1.5 rounded-full bg-zinc-400" aria-hidden="true" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
