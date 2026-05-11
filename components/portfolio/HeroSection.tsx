import { portfolioData } from "@/data/portfolioData";

export function HeroSection() {
  const { hero } = portfolioData;

  return (
    <section id="home" className="border-b border-zinc-200/70 py-16 sm:py-24">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Portfolio</p>
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
            {hero.name}
          </h1>
          <p className="max-w-3xl text-lg text-zinc-600 sm:text-xl">{hero.title}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm text-zinc-600">
          {hero.contact.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-zinc-300 px-3 py-1.5 transition-colors hover:border-zinc-900 hover:text-zinc-900"
              >
                {item.value}
              </a>
            ) : (
              <span key={item.label} className="rounded-full border border-zinc-300 px-3 py-1.5">
                {item.value}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
