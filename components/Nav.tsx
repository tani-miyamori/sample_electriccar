"use client";

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a
          href="#top"
          className="font-mono text-sm font-semibold tracking-[0.4em] text-titanium"
        >
          VOLTA
        </a>

        <ul className="hidden items-center gap-10 font-mono text-xs tracking-widest text-aluminium md:flex">
          {["DESIGN", "PERFORMANCE", "RANGE"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="transition-colors duration-200 hover:text-titanium"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reserve"
          className="group relative rounded-full border border-lightning/20 bg-lightning/5 px-5 py-2 font-mono text-xs tracking-widest text-titanium backdrop-blur-md transition-all duration-300 hover:border-lightning/60 hover:shadow-[0_0_24px_-4px_rgba(226,232,240,0.5)]"
        >
          RESERVE
          <span className="ml-2 text-lightning">→</span>
        </a>
      </nav>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-lightning/15 to-transparent" />
    </header>
  );
}
