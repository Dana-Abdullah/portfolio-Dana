import { portfolioData } from "@/data/portfolioData";

export function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-18">
      <div className="grid gap-6 sm:grid-cols-[180px_1fr] sm:gap-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">About</h2>
        <div className="space-y-4 text-zinc-700">
          {portfolioData.about.map((paragraph) => (
            <p key={paragraph} className="leading-8">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
