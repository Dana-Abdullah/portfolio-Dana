const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-[rgba(247,245,242,0.9)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#home" className="text-sm font-semibold tracking-wide text-zinc-900">
          Dana Alyabis
        </a>
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-4 text-sm text-zinc-600 sm:gap-6">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-zinc-900">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
