import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { AnimeTitle } from "@/lib/catalog";

export function AnimeCard({ anime, rank }: { anime: AnimeTitle; rank?: number }) {
  return (
    <article className="anime-card">
      <Link href={`/anime/${anime.malId}`} className="anime-card-link" aria-label={`Lihat ${anime.title}`}>
        <div className="poster-frame">
          <Image
            src={anime.image}
            alt={`Poster ${anime.title}`}
            fill
            sizes="(max-width: 640px) 42vw, (max-width: 1100px) 22vw, 170px"
            unoptimized
            className="poster-image"
          />
          {typeof rank === "number" && <span className="poster-rank">#{rank}</span>}
          {anime.type && <span className="poster-format">{anime.type}</span>}
        </div>
        <div className="anime-card-meta">
          <h3>{anime.title}</h3>
          <div className="anime-card-subline">
            <span>{anime.year ?? "—"}</span>
            {anime.score !== null && <span className="anime-score"><Star size={11} fill="currentColor" /> {anime.score.toFixed(1)}</span>}
          </div>
        </div>
      </Link>
    </article>
  );
}
