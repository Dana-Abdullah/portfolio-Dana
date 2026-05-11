import { portfolioData } from "@/data/portfolioData";

function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function EducationSkillsSection() {
  return (
    <section className="border-t border-zinc-200/70 py-14 sm:py-18">
      <div className="space-y-14">
        <div id="education" className="grid gap-8 sm:grid-cols-[180px_1fr] sm:gap-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Education
          </h2>
          <div className="space-y-8">
            <div className="space-y-4">
              {portfolioData.education.map((item) => (
                <article key={item.title} className="space-y-1">
                  <h3 className="text-lg font-semibold text-zinc-900">{item.title}</h3>
                  <p className="text-zinc-700">{item.institution}</p>
                  <p className="text-sm text-zinc-500">{item.year}</p>
                </article>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-zinc-900">Certifications</h3>
              {portfolioData.certifications.map((item) => (
                <article key={item.title} className="rounded-2xl border border-zinc-200 p-4">
                  <p className="font-medium text-zinc-900">{item.title}</p>
                  <p className="text-sm text-zinc-600">
                    {item.provider} | {item.year}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div id="skills" className="grid gap-8 sm:grid-cols-[180px_1fr] sm:gap-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Skills & Languages
          </h2>
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-zinc-900">Skills</h3>
              <PillList items={portfolioData.skills} />
            </div>
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-zinc-900">Languages</h3>
              <PillList items={portfolioData.languages} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
