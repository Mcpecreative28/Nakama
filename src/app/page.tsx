import Link from "next/link";
import { ArrowDownRight, ArrowRight, Bookmark, ChevronRight, Compass, Search, Sparkles } from "lucide-react";

const categories = [
  { label: "Anime", detail: "Series & films", href: "/anime", code: "01" },
  { label: "Manga", detail: "Japanese comics", href: "/manga", code: "02" },
  { label: "Manhwa", detail: "Korean comics", href: "/manhwa", code: "03" },
  { label: "Manhua", detail: "Chinese comics", href: "/manhua", code: "04" }
];

const shelves = [
  { number: "01", title: "Recently updated", description: "Pick up where the story moves next.", href: "/updates", action: "View updates" },
  { number: "02", title: "Find your next world", description: "Browse by genre, mood, or format.", href: "/genres", action: "Browse genres" },
  { number: "03", title: "Your personal shelf", description: "Keep your watchlist and reading progress together.", href: "/library", action: "Open library" }
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header">
        <div className="container-nakama header-inner">
          <Link href="/" className="brand" aria-label="Nakama home">
            <span className="brand-mark">N</span>
            <span className="brand-name">nakama<span className="brand-period">.</span></span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link className="nav-active" href="/">Discover</Link>
            <Link href="/anime">Anime</Link>
            <Link href="/manga">Comics</Link>
            <Link href="/updates">Updates</Link>
          </nav>
          <div className="header-actions">
            <Link href="/search" className="icon-action" aria-label="Search"><Search size={18} strokeWidth={1.8} /></Link>
            <Link href="/login" className="sign-in">Sign in <ArrowUpRightIcon /></Link>
          </div>
        </div>
      </header>

      <section className="hero-section container-nakama">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A home for stories</div>
          <h1>Find a story.<br /><em>Lose yourself.</em></h1>
          <p className="hero-description">Anime to watch. Comics to read. A growing collection of worlds, all in one place.</p>
          <div className="hero-actions">
            <Link href="/discover" className="button-primary">Explore the library <ArrowRight size={16} /></Link>
            <Link href="/genres" className="text-link">Browse genres <ArrowDownRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span className="live-dot" /> One place for anime, manga, manhwa & manhua</div>
        </div>

        <div className="hero-art" aria-label="Nakama story collection artwork">
          <div className="art-grain" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-vertical-text">STORIES / WORLDS / PEOPLE</div>
          <div className="art-index">Nº 001 — THE COLLECTION</div>
          <div className="art-title">STAY<br />CURIOUS<span>.</span></div>
          <div className="art-bottom"><span>WATCH · READ · REPEAT</span><span>EST. FOR STORY LOVERS</span></div>
          <div className="art-stamp">NK<br /><small>01</small></div>
        </div>
      </section>

      <section className="container-nakama format-section" aria-labelledby="format-heading">
        <div className="section-heading">
          <div><span className="section-kicker">Choose your format</span><h2 id="format-heading">Where do you want to go?</h2></div>
          <span className="section-index">01 / FORMATS</span>
        </div>
        <div className="format-grid">
          {categories.map((item) => (
            <Link href={item.href} className="format-card" key={item.code}>
              <span className="format-code">{item.code}</span>
              <span className="format-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
              <span className="format-arrow"><ArrowUpRightIcon /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-nakama discovery-section">
        <div className="section-heading">
          <div><span className="section-kicker">Make it yours</span><h2>A better way to keep up.</h2></div>
          <span className="section-index">02 / YOUR SPACE</span>
        </div>
        <div className="shelf-grid">
          {shelves.map((item) => (
            <Link href={item.href} className="shelf-card" key={item.number}>
              <span className="shelf-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
              <span className="shelf-action">{item.action} <ChevronRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-nakama closing-note">
        <div className="closing-rule" />
        <p>Good stories are better when you have a place to return to.</p>
        <Link href="/discover" aria-label="Discover stories"><Compass size={20} /></Link>
      </section>

      <footer className="site-footer">
        <div className="container-nakama footer-inner">
          <Link href="/" className="footer-brand">nakama<span>.</span></Link>
          <p>Made for the stories that stay with you.</p>
          <div className="footer-links"><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/dmca">Content policy</Link></div>
          <span className="copyright">© {new Date().getFullYear()} Nakama</span>
        </div>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowUpRight size={15} strokeWidth={1.8} />;
}

import { ArrowUpRight } from "lucide-react";
