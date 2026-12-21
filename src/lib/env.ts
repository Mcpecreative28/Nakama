import { z } from "zod";

const url = z.string().url();
export const serverEnv = z.object({
  DATABASE_URL: url,
  DATABASE_URL_UNPOOLED: url,
  AUTH_SECRET: z.string().min(32).optional(),
  NEXT_PUBLIC_APP_URL: url.default("http://localhost:3000")
}).parse({
  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_URL_UNPOOLED: process.env.DATABASE_URL_UNPOOLED,
  AUTH_SECRET: process.env.AUTH_SECRET,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL
});

export const publicEnv = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
};
