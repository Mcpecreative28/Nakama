export type AnimeTitle = {
  malId: number;
  title: string;
  titleEnglish: string | null;
  image: string;
  synopsis: string | null;
  score: number | null;
  year: number | null;
  episodes: number | null;
  status: string | null;
  type: string | null;
  genres: string[];
  url: string;
};

type JikanAnime = {
  mal_id: number;
  title: string;
  title_english: string | null;
  images?: { webp?: { large_image_url?: string; image_url?: string }; jpg?: { large_image_url?: string; image_url?: string } };
  synopsis: string | null;
  score: number | null;
  year: number | null;
  episodes: number | null;
  status: string | null;
  type: string | null;
  genres?: Array<{ name: string }>;
  url: string;
};

type JikanResponse = { data?: JikanAnime[] };

function normalizeAnime(item: JikanAnime): AnimeTitle | null {
  const image = item.images?.webp?.large_image_url ?? item.images?.jpg?.large_image_url ?? item.images?.webp?.image_url ?? item.images?.jpg?.image_url;
  if (!image || !item.mal_id || !item.title) return null;

  return {
    malId: item.mal_id,
    title: item.title,
    titleEnglish: item.title_english,
    image,
    synopsis: item.synopsis,
    score: item.score,
    year: item.year,
    episodes: item.episodes,
    status: item.status,
    type: item.type,
    genres: (item.genres ?? []).map((genre) => genre.name).slice(0, 3),
    url: item.url
  };
}

async function fetchJikan(path: string): Promise<AnimeTitle[]> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 }
    });
    if (!response.ok) return [];
    const payload = (await response.json()) as JikanResponse;
    return (payload.data ?? []).map(normalizeAnime).filter((item): item is AnimeTitle => item !== null);
  } catch {
    return [];
  }
}

export async function getPopularAnime(): Promise<AnimeTitle[]> {
  return fetchJikan("top/anime?filter=bypopularity&limit=12");
}

export async function getCurrentSeasonAnime(): Promise<AnimeTitle[]> {
  return fetchJikan("seasons/now?limit=12");
}

export async function getAnimeById(id: number): Promise<AnimeTitle | null> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 }
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { data?: JikanAnime };
    return payload.data ? normalizeAnime(payload.data) : null;
  } catch {
    return null;
  }
}
