import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookmarkPlus, ChevronRight, Search } from "lucide-react";
import { AnimeCard } from "@/components/anime-card";
import { getCurrentSeasonAnime, getPopularAnime } from "@/lib/catalog";

export const revalidate = 3600;

const formats = [
  { label: "Anime", href: "/anime", detail: "Series & films" },
  { label: "Manga", href: "/manga", detail: "Japanese comics" },
  { label: "Manhwa", href: "/manhwa", detail: "Korean comics" },
  { label: "Manhua", href: "/manhua", detail: "Chinese comics" }
];

export default async function HomePage() {
  const [popular, seasonal] = await Promise.all([getPopularAnime(), getCurrentSeasonAnime()]);
  const featured = popular[0] ?? seasonal[0] ?? null;
  const spotlight = popular.slice(1, 4);

  return (
    <main className="nakama-home">
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="Nakama beranda">
            <span className="brand-symbol">n</span>
            <span>nakama<span className="brand-dot">.</span></span>
          </Link>
          <nav className="main-nav" aria-label="Navigasi utama">
            <Link className="nav-active" href="/">Discover</Link>
            <Link href="/anime">Anime</Link>
            <Link href="/manga">Manga</Link>
            <Link href="/manhwa">Manhwa</Link>
            <Link href="/manhua">Manhua</Link>
          </nav>
          <div className="header-actions">
            <Link href="/search" className="search-link" aria-label="Cari judul"><Search size={17} /></Link>
            <Link href="/login" className="account-link">Masuk <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </header>

      <section className="hero-wrap" aria-label="Anime pilihan">
        {featured ? (
          <>
            <div className="hero-backdrop">
              <Image src={featured.image} alt="" fill priority sizes="100vw" unoptimized className="hero-backdrop-image" />
            </div>
            <div className="hero-shade" />
            <div className="hero-content page-width">
              <div className="hero-copy">
                <div className="hero-eyebrow"><span className="eyebrow-pulse" /> Pilihan komunitas <span className="eyebrow-divider" /> #{featured.malId}</div>
                <p className="hero-overline">POPULAR ANIME / FEATURED</p>
                <h1>{featured.titleEnglish ?? featured.title}</h1>
                <div className="hero-facts">
                  {featured.type && <span>{featured.type}</span>}
                  {featured.year && <span>{featured.year}</span>}
                  {featured.episodes && <span>{featured.episodes} episode</span>}
                  {featured.score !== null && <span className="hero-rating">★ {featured.score.toFixed(1)}</span>}
                </div>
                <p className="hero-synopsis">{featured.synopsis ?? "Temukan detail dan informasi lengkap dari judul ini di katalog Nakama."}</p>
                <div className="hero-actions">
                  <Link href={`/anime/${featured.malId}`} className="button-watch">Lihat detail <ArrowRight size={16} /></Link>
                  <Link href="/login" className="button-save"><BookmarkPlus size={16} /> Simpan ke daftar</Link>
                </div>
              </div>
              <div className="hero-side-note"><span className="hero-side-line" /><span>DISCOVER SOMETHING GOOD</span></div>
            </div>
            <div className="hero-index page-width"><span>01</span><span className="hero-index-rule" /><span>FEATURED TITLE</span></div>
          </>
        ) : (
          <div className="hero-empty page-width">
            <p className="hero-overline">NAKAMA / DISCOVER</p>
            <h1>Temukan cerita berikutnya.</h1>
            <p>Katalog populer sedang tidak bisa dimuat. Coba beberapa saat lagi.</p>
          </div>
        )}
      </section>

      <div className="page-width">
        <section className="format-strip" aria-label="Pilih format">
          <div className="format-intro"><span>JELAJAHI</span><strong>Mulai dari format favoritmu</strong></div>
          <div className="format-links">
            {formats.map((format) => (
              <Link href={format.href} key={format.label} className="format-link">
                <span>{format.label}</span><small>{format.detail}</small><ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </section>

        <section className="catalog-section popular-section" aria-labelledby="popular-heading">
          <div className="section-topline">
            <div><span className="section-kicker">YANG PALING DICARI</span><h2 id="popular-heading">Anime populer</h2></div>
            <Link href="/anime?sort=popular" className="section-more">Lihat semua <ArrowRight size={15} /></Link>
          </div>
          {popular.length > 0 ? (
            <div className="poster-rail">
              {popular.slice(0, 10).map((anime, index) => <AnimeCard anime={anime} rank={index + 1} key={anime.malId} />)}
            </div>
          ) : (
            <div className="catalog-empty">Belum bisa mengambil katalog populer. Silakan muat ulang beberapa saat lagi.</div>
          )}
        </section>

        <section className="spotlight-section" aria-label="Sorotan katalog">
          <div className="spotlight-visual">
            {spotlight[0] && (
              <>
                <Image src={spotlight[0].image} alt={`Poster ${spotlight[0].title}`} fill sizes="(max-width: 900px) 100vw, 48vw" unoptimized className="spotlight-image" />
                <div className="spotlight-image-shade" />
                <span className="spotlight-image-label">NAKAMA / EDITOR&apos;S PICK</span>
                <span className="spotlight-image-number">02—04</span>
              </>
            )}
          </div>
          <div className="spotlight-copy">
            <span className="section-kicker">LEBIH JAUH DARI TOP CHART</span>
            <h2>Masih banyak dunia untuk ditemukan.</h2>
            <p>Jelajahi judul lain yang sedang ramai dibicarakan, atau simpan yang ingin kamu ikuti nanti.</p>
            <div className="spotlight-list">
              {spotlight.map((anime, index) => (
                <Link href={`/anime/${anime.malId}`} className="spotlight-item" key={anime.malId}>
                  <span className="spotlight-rank">0{index + 2}</span>
                  <span className="spotlight-title"><strong>{anime.titleEnglish ?? anime.title}</strong><small>{anime.type ?? "Anime"}{anime.year ? ` · ${anime.year}` : ""}</small></span>
                  <span className="spotlight-score">{anime.score ? anime.score.toFixed(1) : "—"}</span>
                  <ChevronRight size={16} />
                </Link>
              ))}
            </div>
            <Link href="/discover" className="spotlight-cta">Jelajahi katalog <ArrowUpRight size={15} /></Link>
          </div>
        </section>

        <section className="catalog-section season-section" aria-labelledby="season-heading">
          <div className="section-topline">
            <div><span className="section-kicker">MUSIM BERJALAN</span><h2 id="season-heading">Sedang tayang</h2></div>
            <Link href="/anime?filter=airing" className="section-more">Lihat semua <ArrowRight size={15} /></Link>
          </div>
          {seasonal.length > 0 ? (
            <div className="poster-rail">
              {seasonal.slice(0, 10).map((anime) => <AnimeCard anime={anime} key={anime.malId} />)}
            </div>
          ) : (
            <div className="catalog-empty">Informasi musim terbaru belum tersedia.</div>
          )}
        </section>

        <section className="read-more-band">
          <div><span className="section-kicker">BUKAN CUMA ANIME</span><h2>Cerita juga hidup di halaman.</h2><p>Manga, manhwa, dan manhua punya ruang yang sama di Nakama.</p></div>
          <Link href="/manga" className="read-more-link">Jelajahi komik <ArrowUpRight size={16} /></Link>
        </section>
      </div>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <Link href="/" className="footer-brand">nakama<span>.</span></Link>
          <p>Tempat untuk cerita yang ingin kamu ikuti.</p>
          <div className="footer-links"><Link href="/terms">Ketentuan</Link><Link href="/privacy">Privasi</Link><Link href="/dmca">Kebijakan konten</Link></div>
          <span className="footer-copy">© {new Date().getFullYear()} Nakama</span>
        </div>
      </footer>
    </main>
  );
}
