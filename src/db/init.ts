import { SQLiteDatabase } from "expo-sqlite";
import jewelleryData from "../data/jewellery";

export async function initDb(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = 'wal';
    CREATE TABLE IF NOT EXISTS jewellery_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        photo TEXT,
        is_favourite INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS exchange_rate_cache (
        id INTEGER PRIMARY KEY,
        from_currency TEXT NOT NULL, -- base currency, e.g 'CAD'
        to_currency TEXT NOT NULL UNIQUE, -- target currency, e.g 'CNY', 'USD', 'EUR'
        rate REAL NOT NULL,
        cached_at INTEGER NOT NULL -- Unix timestamp, expires after 24 hours
        );
  `);

  const count = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM jewellery_items",
  );
  if (count?.count === 0) {
    for (const item of jewelleryData) {
      await db.runAsync(
        "INSERT INTO jewellery_items (title, category, description, price, photo, is_favourite, created_at) VALUES(?,?,?,?,?,?,?)",
        [
          item.title,
          item.category,
          item.description,
          item.price,
          item.photo,
          item.isFavourite ? 1 : 0,
          Date.now(),
        ],
      );
    }
  }
}
