import { env } from "cloudflare:workers";

export type ReviewRecord = {
  id: number;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
};

async function ensureReviewsSchema() {
  const db = env.DB;
  if (!db) throw new Error("Cloudflare D1 binding `DB` is unavailable.");
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5), comment TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
    db.prepare("CREATE INDEX IF NOT EXISTS reviews_created_at_idx ON reviews(created_at DESC)"),
  ]);
  return db;
}

export async function listReviews() {
  const db = await ensureReviewsSchema();
  const [summary, rows] = await Promise.all([
    db.prepare("SELECT COUNT(*) AS count, COALESCE(AVG(rating), 0) AS average FROM reviews").first<{ count: number; average: number }>(),
    db.prepare("SELECT id, name, rating, comment, created_at FROM reviews ORDER BY created_at DESC, id DESC LIMIT 8").all<ReviewRecord>(),
  ]);
  return { reviews: rows.results, count: Number(summary?.count ?? 0), average: Number(summary?.average ?? 0) };
}

export async function createReview(name: string, rating: number, comment: string) {
  const db = await ensureReviewsSchema();
  return db.prepare("INSERT INTO reviews (name, rating, comment) VALUES (?, ?, ?) RETURNING id, name, rating, comment, created_at")
    .bind(name, rating, comment)
    .first<ReviewRecord>();
}
