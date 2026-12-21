import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import {
  boolean, check, index, integer, jsonb, pgEnum, pgTable, primaryKey,
  text, timestamp, uniqueIndex, uuid, varchar
} from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();

export const userRoleEnum = pgEnum("user_role", ["user", "moderator", "admin"]);
export const mediaTypeEnum = pgEnum("media_type", ["anime", "manga", "manhwa", "manhua"]);
export const mediaStatusEnum = pgEnum("media_status", ["ongoing", "completed", "hiatus", "cancelled", "upcoming"]);
export const colorTypeEnum = pgEnum("color_type", ["bw", "color", "partial"]);
export const libraryStatusEnum = pgEnum("library_status", ["watching", "reading", "plan", "completed", "dropped", "on_hold"]);
export const reportStatusEnum = pgEnum("report_status", ["open", "reviewing", "resolved", "rejected"]);
export const chatStatusEnum = pgEnum("chat_status", ["visible", "deleted", "hidden"]);

export const users = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  name: varchar("name", { length: 80 }),
  email: varchar("email", { length: 320 }),
  emailVerified: timestamp("email_verified", { withTimezone: true }),
  image: text("image"),
  passwordHash: text("password_hash"),
  role: userRoleEnum("role").notNull().default("user"),
  isBanned: boolean("is_banned").notNull().default(false),
  chatMutedUntil: timestamp("chat_muted_until", { withTimezone: true }),
  totpEnabled: boolean("totp_enabled").notNull().default(false),
  totpSecretEncrypted: text("totp_secret_encrypted"),
  backupCodesHash: jsonb("backup_codes_hash").$type<string[]>().notNull().default([]),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("users_email_lower_unique").on(sql`lower(${t.email})`),
  index("users_role_idx").on(t.role),
  index("users_created_at_idx").on(t.createdAt)
]);

// Column property names follow Auth.js DrizzleAdapter's expected account shape.
export const accounts = pgTable("accounts", {
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: varchar("type", { length: 32 }).notNull(),
  provider: varchar("provider", { length: 64 }).notNull(),
  providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
  refresh_token: text("refresh_token"),
  access_token: text("access_token"),
  expires_at: integer("expires_at"),
  token_type: varchar("token_type", { length: 64 }),
  scope: text("scope"),
  id_token: text("id_token"),
  session_state: text("session_state")
}, (t) => [
  primaryKey({ columns: [t.provider, t.providerAccountId] }),
  index("accounts_user_id_idx").on(t.userId)
]);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { withTimezone: true }).notNull()
}, (t) => [index("sessions_user_id_idx").on(t.userId)]);

export const verificationTokens = pgTable("verification_tokens", {
  identifier: text("identifier").notNull(),
  token: text("token").notNull().unique(),
  expires: timestamp("expires", { withTimezone: true }).notNull()
}, (t) => [primaryKey({ columns: [t.identifier, t.token] })]);

export const passwordResetTokens = pgTable("password_reset_tokens", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: createdAt()
}, (t) => [index("password_reset_user_idx").on(t.userId)]);

export const userSessions = pgTable("user_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sessionFamily: uuid("session_family").notNull(),
  userAgent: varchar("user_agent", { length: 512 }),
  ipHash: varchar("ip_hash", { length: 128 }),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  createdAt: createdAt()
}, (t) => [index("user_sessions_user_idx").on(t.userId), index("user_sessions_family_idx").on(t.sessionFamily)]);

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: mediaTypeEnum("type").notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  altTitles: jsonb("alt_titles").$type<string[]>().notNull().default([]),
  slug: varchar("slug", { length: 340 }).notNull().unique(),
  synopsis: text("synopsis"),
  coverUrl: text("cover_url"),
  bannerUrl: text("banner_url"),
  status: mediaStatusEnum("status").notNull().default("upcoming"),
  releaseYear: integer("release_year"),
  season: varchar("season", { length: 24 }),
  studio: varchar("studio", { length: 160 }),
  score: integer("score"),
  colored: boolean("colored").notNull().default(false),
  colorType: colorTypeEnum("color_type").notNull().default("bw"),
  sourceMetadata: jsonb("source_metadata").$type<Record<string, unknown>>().notNull().default({}),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [
  index("media_type_status_idx").on(t.type, t.status),
  index("media_year_idx").on(t.releaseYear),
  index("media_created_idx").on(t.createdAt),
  check("media_score_range", sql`${t.score} IS NULL OR (${t.score} BETWEEN 0 AND 100)`),
  check("media_year_range", sql`${t.releaseYear} IS NULL OR (${t.releaseYear} BETWEEN 1900 AND 2200)`)
]);

export const contentProviders = pgTable("content_providers", {
  id: uuid("id").primaryKey().defaultRandom(),
  providerKey: varchar("provider_key", { length: 80 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  legal: boolean("legal").notNull(),
  mediaTypes: jsonb("media_types").$type<("anime" | "manga" | "manhwa" | "manhua")[]>().notNull().default([]),
  baseUrl: text("base_url").notNull(),
  enabled: boolean("enabled").notNull().default(true),
  config: jsonb("config").$type<Record<string, unknown>>().notNull().default({}),
  createdAt: createdAt(),
  updatedAt: updatedAt()
});

export const providerItems = pgTable("provider_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  providerId: uuid("provider_id").notNull().references(() => contentProviders.id, { onDelete: "cascade" }),
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  externalId: varchar("external_id", { length: 255 }).notNull(),
  externalUrl: text("external_url"),
  lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }),
  createdAt: createdAt()
}, (t) => [
  uniqueIndex("provider_items_external_unique").on(t.providerId, t.externalId),
  index("provider_items_media_idx").on(t.mediaId)
]);

export const episodes = pgTable("episodes", {
  id: uuid("id").primaryKey().defaultRandom(),
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  number: integer("number").notNull(),
  title: varchar("title", { length: 300 }),
  synopsis: text("synopsis"),
  thumbnailUrl: text("thumbnail_url"),
  durationSeconds: integer("duration_seconds"),
  airDate: timestamp("air_date", { withTimezone: true }),
  subtitleTracks: jsonb("subtitle_tracks").$type<{ lang: string; label: string; src: string; format: "vtt" | "ass" }[]>().notNull().default([]),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("episodes_media_number_unique").on(t.mediaId, t.number),
  check("episodes_number_positive", sql`${t.number} > 0`),
  check("episodes_duration_positive", sql`${t.durationSeconds} IS NULL OR ${t.durationSeconds} > 0`)
]);

export const chapters = pgTable("chapters", {
  id: uuid("id").primaryKey().defaultRandom(),
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  number: integer("number").notNull(),
  title: varchar("title", { length: 300 }),
  volume: integer("volume"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("chapters_media_number_unique").on(t.mediaId, t.number),
  check("chapters_number_nonnegative", sql`${t.number} >= 0`)
]);

export const pages = pgTable("pages", {
  id: uuid("id").primaryKey().defaultRandom(),
  chapterId: uuid("chapter_id").notNull().references(() => chapters.id, { onDelete: "cascade" }),
  pageNumber: integer("page_number").notNull(),
  imageUrl: text("image_url").notNull(),
  width: integer("width"),
  height: integer("height"),
  createdAt: createdAt()
}, (t) => [
  uniqueIndex("pages_chapter_number_unique").on(t.chapterId, t.pageNumber),
  check("pages_number_positive", sql`${t.pageNumber} > 0`)
]);

export const genres = pgTable("genres", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 80 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  createdAt: createdAt()
});

export const mediaGenres = pgTable("media_genres", {
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  genreId: uuid("genre_id").notNull().references(() => genres.id, { onDelete: "cascade" })
}, (t) => [primaryKey({ columns: [t.mediaId, t.genreId] })]);

export const libraryEntries = pgTable("library_entries", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  status: libraryStatusEnum("status").notNull(),
  rating: integer("rating"),
  notes: varchar("notes", { length: 1000 }),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("library_user_media_unique").on(t.userId, t.mediaId),
  index("library_user_status_idx").on(t.userId, t.status),
  check("library_rating_range", sql`${t.rating} IS NULL OR ${t.rating} BETWEEN 1 AND 10`)
]);

export const watchProgress = pgTable("watch_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  episodeId: uuid("episode_id").notNull().references(() => episodes.id, { onDelete: "cascade" }),
  positionSeconds: integer("position_seconds").notNull().default(0),
  completed: boolean("completed").notNull().default(false),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("watch_progress_user_episode_unique").on(t.userId, t.episodeId),
  check("watch_progress_position_nonnegative", sql`${t.positionSeconds} >= 0`)
]);

export const readProgress = pgTable("read_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  chapterId: uuid("chapter_id").notNull().references(() => chapters.id, { onDelete: "cascade" }),
  pageNumber: integer("page_number").notNull().default(1),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("read_progress_user_chapter_unique").on(t.userId, t.chapterId),
  check("read_progress_page_positive", sql`${t.pageNumber} > 0`)
]);

export const comments = pgTable("comments", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  parentId: uuid("parent_id"),
  body: varchar("body", { length: 5000 }).notNull(),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [index("comments_media_created_idx").on(t.mediaId, t.createdAt), index("comments_parent_idx").on(t.parentId)]);

export const reviews = pgTable("reviews", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  mediaId: uuid("media_id").notNull().references(() => media.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  body: varchar("body", { length: 10000 }),
  createdAt: createdAt(),
  updatedAt: updatedAt()
}, (t) => [
  uniqueIndex("reviews_user_media_unique").on(t.userId, t.mediaId),
  check("reviews_rating_range", sql`${t.rating} BETWEEN 1 AND 10`)
]);

export const reports = pgTable("reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  reporterId: text("reporter_id").references(() => users.id, { onDelete: "set null" }),
  mediaId: uuid("media_id").references(() => media.id, { onDelete: "cascade" }),
  commentId: uuid("comment_id").references(() => comments.id, { onDelete: "cascade" }),
  chatMessageId: uuid("chat_message_id"),
  reason: varchar("reason", { length: 120 }).notNull(),
  details: varchar("details", { length: 2000 }),
  status: reportStatusEnum("status").notNull().default("open"),
  resolvedBy: text("resolved_by").references(() => users.id, { onDelete: "set null" }),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  createdAt: createdAt()
}, (t) => [
  index("reports_status_created_idx").on(t.status, t.createdAt),
  check("reports_single_target", sql`num_nonnulls(${t.mediaId}, ${t.commentId}, ${t.chatMessageId}) = 1`)
]);

export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: varchar("type", { length: 80 }).notNull(),
  title: varchar("title", { length: 180 }).notNull(),
  body: varchar("body", { length: 1000 }),
  href: text("href"),
  readAt: timestamp("read_at", { withTimezone: true }),
  createdAt: createdAt()
}, (t) => [index("notifications_user_created_idx").on(t.userId, t.createdAt)]);

export const chatMessages = pgTable("chat_messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  body: varchar("body", { length: 500 }).notNull(),
  status: chatStatusEnum("status").notNull().default("visible"),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  deletedBy: text("deleted_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt()
}, (t) => [index("chat_messages_created_idx").on(t.createdAt), index("chat_messages_user_created_idx").on(t.userId, t.createdAt)]);

export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  actorId: text("actor_id").references(() => users.id, { onDelete: "set null" }),
  action: varchar("action", { length: 120 }).notNull(),
  targetType: varchar("target_type", { length: 80 }).notNull(),
  targetId: varchar("target_id", { length: 128 }),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
  ipHash: varchar("ip_hash", { length: 128 }),
  createdAt: createdAt()
}, (t) => [index("audit_logs_actor_created_idx").on(t.actorId, t.createdAt), index("audit_logs_target_idx").on(t.targetType, t.targetId)]);
