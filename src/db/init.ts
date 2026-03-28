import { SQLiteDatabase } from "expo-sqlite";

export async function initDb(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = 'wal';
    CREATE TABLE IF NOT EXISTS jewellery_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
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
        to_currency TEXT NOT NULL, -- target currency, e.g 'CNY', 'USD', 'EUR'
        rate REAL NOT NULL,
        cached_at INTEGER NOT NULL -- Unix timestamp, expires after 24 hours
        );
  `);
}
