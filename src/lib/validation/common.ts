import { z } from "zod";

export const uuidSchema = z.string().uuid();
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20)
});
export const mediaTypeSchema = z.enum(["anime", "manga", "manhwa", "manhua"]);
export const subtitleTrackSchema = z.object({
  lang: z.string().min(2).max(10),
  label: z.string().min(1).max(50),
  src: z.string().url().refine((value) => ["http:", "https:"].includes(new URL(value).protocol)),
  format: z.enum(["vtt", "ass"])
});
export const chatMessageSchema = z.object({ body: z.string().trim().min(1).max(500) });
