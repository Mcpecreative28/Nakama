import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimeCard } from "@/components/anime-card";
import { getPopularAnime, getCurrentSeasonAnime } from "@/lib/catalog";

export const revalidate = 3600;

export default async function AnimeCatalogPage() {
  const [popular, seasonal] = await Promise.all([getPopularAnime(), getCurrentSeasonAnime()]);
  return (
    <main className="catalog-page">
      <div className="page-width">
        <Link href="/" className="detail-back"><ArrowLeft size={15} /> Kembali ke discover</Link>
        <header className="catalog-page-heading">
          <span className="section-kicker">NAKAMA / ANIME</span>
          <h1>Anime catalog</h1>
          <p>Temukan judul populer dan anime yang sedang tayang.</p>
        </header>
        <section className="catalog-section">
          <div className="section-topline"><div><span className="section-kicker">TOP RANKED</span><h2>Anime populer</h2></div></div>
          {popular.length ? <div className="catalog-grid">{popular.map((anime, index) => <AnimeCard anime={anime} rank={index + 1} key={anime.malId} />)}</div> : <div className="catalog-empty">Katalog populer belum tersedia. Coba lagi nanti.</div>}
        </section>
        <section className="catalog-section">
          <div className="section-topline"><div><span className="section-kicker">CURRENT SEASON</span><h2>Sedang tayang</h2></div></div>
          {seasonal.length ? <div className="catalog-grid">{seasonal.map((anime) => <AnimeCard anime={anime} key={anime.malId} />)}</div> : <div className="catalog-empty">Informasi musim terbaru belum tersedia.</div>}
        </section>
      </div>
    </main>
  );
}
