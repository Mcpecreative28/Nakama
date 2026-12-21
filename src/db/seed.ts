import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { contentProviders, genres } from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required to seed Nakama.");

const db = drizzle({ client: neon(connectionString) });

const genreRows = [
  ["Action", "action"],
  ["Adventure", "adventure"],
  ["Comedy", "comedy"],
  ["Drama", "drama"],
  ["Fantasy", "fantasy"],
  ["Horror", "horror"],
  ["Mystery", "mystery"],
  ["Romance", "romance"],
  ["Sci-Fi", "sci-fi"],
  ["Slice of Life", "slice-of-life"],
  ["Sports", "sports"],
  ["Supernatural", "supernatural"]
] as const;

const providerRows: (typeof contentProviders.$inferInsert)[] = [
  {
    providerKey: "anilist",
    name: "AniList",
    legal: true,
    mediaTypes: ["anime"],
    baseUrl: "https://graphql.anilist.co"
  },
  {
    providerKey: "jikan",
    name: "Jikan",
    legal: true,
    mediaTypes: ["anime"],
    baseUrl: "https://api.jikan.moe/v4"
  },
  {
    providerKey: "mangadex",
    name: "MangaDex",
    legal: true,
    mediaTypes: ["manga", "manhwa", "manhua"],
    baseUrl: "https://api.mangadex.org"
  }
];

async function main() {
  await db
    .insert(genres)
    .values(genreRows.map(([name, slug]) => ({ name, slug })))
    .onConflictDoNothing();

  await db.insert(contentProviders).values(providerRows).onConflictDoNothing();
  console.info("Nakama reference data seeded.");
}

main().catch((error: unknown) => {
  console.error("Seed failed:", error instanceof Error ? error.message : "Unknown error");
  process.exitCode = 1;
});
