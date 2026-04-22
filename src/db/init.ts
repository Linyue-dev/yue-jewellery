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
        created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS exchange_rate_cache (
        id INTEGER PRIMARY KEY,
        from_currency TEXT NOT NULL, -- base currency, e.g 'CAD'
        to_currency TEXT NOT NULL UNIQUE, -- target currency, e.g 'CNY', 'USD', 'EUR'
        rate REAL NOT NULL,
        cached_at INTEGER NOT NULL -- Unix timestamp, expires after 24 hours
    );

    CREATE TABLE IF NOT EXISTS favourites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    jewellery_id INTEGER NOT NULL,
    FOREIGN KEY (jewellery_id) REFERENCES jewellery_items(id)
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
        user_id TEXT PRIMARY KEY,
        preferred_currency TEXT DEFAULT 'CAD'
    );
  `);

  const count = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM jewellery_items",
  );
  if (count?.count === 0) {
    for (const item of jewelleryData) { 
      await db.runAsync(
        "INSERT INTO jewellery_items (title, category, description, price, photo, created_at) VALUES(?,?,?,?,?,?)",
        [
          item.title,
          item.category,
          item.description,
          item.price,
          item.photo,
          Date.now(),
        ],
      );
    }
  }
}
