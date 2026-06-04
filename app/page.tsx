import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Specs from "@/components/Specs";

export default function Home() {
  return (
    <main className="relative bg-obsidian">
      <Nav />
      <Hero />
      <Specs />

      {/* reserve anchor / closing CTA strip */}
      <section
        id="reserve"
        className="border-t border-lightning/10 px-6 py-24 text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-titanium sm:text-4xl">
          The current is waiting.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-aluminium">
          VOLTA の事前予約は、本日より受付開始。先行体験の権利を確保してください。
        </p>
        <a
          href="#top"
          className="mt-8 inline-block rounded-full bg-titanium px-8 py-3 font-mono text-xs tracking-widest text-obsidian transition-transform duration-200 hover:scale-105"
        >
          事前予約する →
        </a>
      </section>
    </main>
  );
}
