export function Footer() {
  return (
    <footer className="border-t border-zinc-200/70">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p>Built with Next.js, React, and Tailwind CSS.</p>
        <p>{new Date().getFullYear()} Dana Alyabis</p>
      </div>
    </footer>
  );
}
