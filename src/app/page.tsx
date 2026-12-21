import Link from "next/link";
import { ArrowRight, BookOpen, Play, Search } from "lucide-react";

const navigation = [
  { label: "Discover", href: "#discover" },
  { label: "Anime", href: "#anime" },
  { label: "Manga", href: "#manga" },
  { label: "Community", href: "#community" }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border">
        <div className="container-nakama flex h-[68px] items-center justify-between gap-5">
          <Link href="/" className="flex items-center gap-2" aria-label="Nakama home">
            <span className="text-2xl font-black tracking-[-0.09em]">NAKAMA</span><span className="mt-1 size-1.5 rounded-full bg-accent" />
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {navigation.map((item) => <a key={item.label} href={item.href} className="text-sm text-muted transition-colors hover:text-foreground">{item.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#discover" aria-label="Search titles" className="flex size-10 items-center justify-center rounded-md border border-border hover:bg-surface"><Search size={18} /></a>
            <a href="/login" className="hidden rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-black sm:block">Sign in</a>
          </div>
        </div>
      </header>

      <section id="discover" className="container-nakama py-12 md:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="mb-7 flex items-center gap-3"><span className="h-px w-9 bg-accent" /><span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Your story starts here</span></div>
            <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-[-0.065em] md:text-7xl lg:text-8xl">Stories worth<br /><span className="font-serif font-normal italic text-accent">staying for.</span></h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-muted md:text-base">Discover anime, manga, manhwa, and manhua. One library, different worlds, endless stories.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#anime" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-accent px-5 text-sm font-semibold text-black transition-opacity hover:opacity-85">Explore titles <ArrowRight size={17} /></a>
              <a href="#manga" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-border px-5 text-sm font-medium hover:bg-surface"><BookOpen size={17} /> Read comics</a>
            </div>
          </div>
          <aside className="border-l border-border pl-6 lg:pb-2">
            <span className="text-xs uppercase tracking-[0.18em] text-muted">The Nakama experience</span>
            <div className="mt-6 space-y-5">
              {["Discover something new.", "Watch and read your way.", "Keep your stories together."].map((item, index) => <div key={item}><div className="text-3xl font-semibold tracking-tight">{String(index + 1).padStart(2, "0")}</div><p className="mt-1 text-sm text-muted">{item}</p>{index !== 2 && <div className="mt-5 h-px bg-border" />}</div>)}
            </div>
          </aside>
        </div>
      </section>

      <section className="container-nakama pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <a id="anime" href="/anime" className="group flex min-h-[220px] flex-col justify-between rounded-md border border-border bg-surface p-6 transition-colors hover:bg-surface-raised md:min-h-[280px] md:p-9">
            <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-[0.18em] text-muted">Mode 01</span><Play size={20} /></div>
            <div><h2 className="text-4xl font-semibold tracking-[-0.06em]">Watch.</h2><p className="mt-2 text-sm text-muted">Anime, episodes, and your next favorite series.</p></div>
            <span className="self-end translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"><ArrowRight /></span>
          </a>
          <a id="manga" href="/manga" className="group flex min-h-[220px] flex-col justify-between rounded-md border border-border bg-surface p-6 transition-colors hover:bg-surface-raised md:min-h-[280px] md:p-9">
            <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-[0.18em] text-muted">Mode 02</span><BookOpen size={20} /></div>
            <div><h2 className="text-4xl font-semibold tracking-[-0.06em]">Read.</h2><p className="mt-2 text-sm text-muted">Manga, manhwa, manhua, and illustrated stories.</p></div>
            <span className="self-end translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"><ArrowRight /></span>
          </a>
        </div>
      </section>
      <footer id="community" className="border-t border-border">
        <div className="container-nakama flex flex-col justify-between gap-4 py-7 text-xs text-muted sm:flex-row"><span>NAKAMA — Stories worth staying for.</span><div className="flex flex-wrap gap-5"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/dmca">Content Policy</a></div></div>
      </footer>
    </main>
  );
}
