import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookmarkPlus, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { getAnimeById } from "@/lib/catalog";

type PageProps = { params: Promise<{ id: string }> };

export default async function AnimeDetailPage({ params }: PageProps) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const anime = await getAnimeById(Number(id));
  if (!anime) notFound();

  return (
    <main className="detail-page">
      <div className="detail-backdrop">
        <Image src={anime.image} alt="" fill sizes="100vw" unoptimized />
      </div>
      <div className="detail-shade" />
      <div className="detail-shell">
        <Link href="/" className="detail-back"><ArrowLeft size={15} /> Kembali ke discover</Link>
        <div className="detail-layout">
          <div className="detail-poster">
            <Image src={anime.image} alt={`Poster ${anime.title}`} fill sizes="(max-width: 700px) 55vw, 300px" unoptimized />
          </div>
          <div className="detail-copy">
            <span className="section-kicker">NAKAMA / ANIME CATALOG</span>
            <h1>{anime.titleEnglish ?? anime.title}</h1>
            {anime.titleEnglish && <p className="detail-original-title">{anime.title}</p>}
            <div className="detail-facts">
              {anime.type && <span>{anime.type}</span>}
              {anime.year && <span>{anime.year}</span>}
              {anime.episodes && <span>{anime.episodes} episode</span>}
              {anime.status && <span>{anime.status}</span>}
              {anime.score !== null && <span className="detail-rating"><Star size={13} fill="currentColor" /> {anime.score.toFixed(1)}</span>}
            </div>
            <div className="detail-genres">{anime.genres.map((genre) => <span key={genre}>{genre}</span>)}</div>
            <h2>Sinopsis</h2>
            <p className="detail-synopsis">{anime.synopsis ?? "Sinopsis belum tersedia dari sumber katalog."}</p>
            <div className="detail-actions">
              <Link href="/login" className="button-watch"><BookmarkPlus size={16} /> Simpan ke daftar</Link>
              <a href={anime.url} target="_blank" rel="noreferrer" className="detail-source">Sumber informasi <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </div>
        <p className="detail-disclaimer">Informasi katalog dan artwork ditampilkan melalui sumber metadata eksternal. Ketersediaan streaming tidak dijanjikan pada halaman ini.</p>
      </div>
    </main>
  );
}
