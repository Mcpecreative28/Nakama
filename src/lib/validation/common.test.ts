import { describe, expect, it } from "vitest";
import { chatMessageSchema, mediaTypeSchema, paginationSchema, uuidSchema } from "./common";

describe("shared validation", () => {
  it("validates UUIDs", () => {
    expect(uuidSchema.safeParse("550e8400-e29b-41d4-a716-446655440000").success).toBe(true);
    expect(uuidSchema.safeParse("bad-id").success).toBe(false);
  });
  it("limits supported media types", () => {
    expect(mediaTypeSchema.safeParse("manhwa").success).toBe(true);
    expect(mediaTypeSchema.safeParse("video").success).toBe(false);
  });
  it("bounds pagination", () => {
    expect(paginationSchema.parse({})).toEqual({ page: 1, limit: 20 });
    expect(paginationSchema.safeParse({ page: 1, limit: 500 }).success).toBe(false);
  });
  it("limits chat message size", () => {
    expect(chatMessageSchema.safeParse({ body: "Hello Nakama" }).success).toBe(true);
    expect(chatMessageSchema.safeParse({ body: "x".repeat(501) }).success).toBe(false);
  });
});
