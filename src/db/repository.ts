import { SQLiteDatabase } from "expo-sqlite";
import { ExchangeRateData } from "../services/api";
import { Category, JewelleryItem } from "../types/jewelleryItem";

/**
 * Detects SQLite errors caused by Fast Refresh lifecycle races.
 *
 * During Fast Refresh (dev only), React remounts <SQLiteProvider> which closes
 * the old native DB handle. However, in-flight async queries from old useEffect
 * closures may still reference that closed handle, causing "prepareAsync rejected"
 * errors.
 *
 * This function filters those known refresh-time errors so they don't clutter logs.
 * Real database errors will still surface normally.
 */
export function isClosedResourceSqliteError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return (
    message.includes("prepareAsync") &&
    (message.includes("Access to closed resource") ||
      message.includes("API misuse"))
  );
}

/**
 * Retrieves all jewellery items from the db
 * @param db - The SQLite database instance.
 * @returns  A promise that resolves to an array of JewelleryItem objects.
 */
export async function getAllItems(
  db: SQLiteDatabase,
): Promise<JewelleryItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Demo delay
  const rows = await db.getAllAsync<{
    id: number;
    title: string;
    category: string;
    description: string;
    price: number;
    photo: string;
  }>("SELECT * FROM jewellery_items");

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category as Category,
    description: row.description,
    price: row.price,
    photo: row.photo,
  }));
}

/**
 * Insert a new jewellery item into the db
 * @param db - The SQLite database instance.
 * @param item - The jewellery item to insert (without the id).
 * @returns A promise that resolves to the ID of the newly inserted item.
 */
export async function insertItem(
  db: SQLiteDatabase,
  item: Omit<JewelleryItem, "id">,
): Promise<number> {
  const result = await db.runAsync(
    "INSERT INTO jewellery_items (title, category, description, price, photo, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [
      item.title,
      item.category,
      item.description,
      item.price,
      item.photo,
      Date.now(),
    ],
  );
  return result.lastInsertRowId;
}

/**
 * Updates an existing jewellery item in the database.
 *
 * @param db - The SQLite database instance.
 * @param id - The ID of the item to update.
 * @param changes - The updated jewellery item data (excluding the id).
 * @returns A promise that resolves when the update is complete.
 */
export async function updateItem(
  db: SQLiteDatabase,
  id: number,
  changes: Omit<JewelleryItem, "id">,
): Promise<void> {
  await db.runAsync(
    "UPDATE jewellery_items SET title=?, category=?, description=?, price=?, photo=? WHERE id=?",
    [
      changes.title,
      changes.category,
      changes.description,
      changes.price,
      changes.photo,
      id,
    ],
  );
}

/**
 * Deletes a jewellery item from the database.
 *
 * @param db - The SQLite database instance.
 * @param id - The ID of the item to delete.
 * @returns A promise that resolves when the deletion is complete.
 */
export async function deleteItem(
  db: SQLiteDatabase,
  id: number,
): Promise<void> {
  await db.runAsync("DELETE FROM jewellery_items WHERE id=?", [id]);
}

/**
 * Add a jewellery item to user's favourites
 * @param - db The SQLite database instance.
 * @param - userId The ID of user
 * @param - jewelleryId The ID of the item
 */
export async function addFavourite(
  db: SQLiteDatabase,
  userId: string,
  jewelleryId: number,
): Promise<void> {
  await db.runAsync(
    "INSERT OR IGNORE INTO  favourites (user_id, jewellery_id) VALUES (?,?)",
    [userId, jewelleryId],
  );
}
/**
 * Remove a jewellery item from user's favourites
 * @param -  db The SQLite database instance.
 * @param -  userId The ID of user
 * @param -  jewelleryId The ID of the item
 */
export async function removeFavourite(
  db: SQLiteDatabase,
  userId: string,
  jewelleryId: number,
): Promise<void> {
  await db.runAsync(
    "DELETE FROM favourites WHERE user_id = ? AND jewellery_id = ?",
    [userId, jewelleryId],
  );
}

/**
 * Get all favourite items for a specific user
 * @param -  db The SQLite database instance.
 * @param -  userId The ID of user
 * @returns -  returns an array of JewelleryItem objects
 */
export async function getFavourites(
  db: SQLiteDatabase,
  userId: string,
): Promise<JewelleryItem[]> {
  const rows = await db.getAllAsync<{
    id: number;
    title: string;
    category: string;
    description: string;
    price: number;
    photo: string;
  }>(
    `SELECT j.* FROM jewellery_items j
     JOIN favourites f ON j.id = f.jewellery_id
     WHERE f.user_id = ?`,
    [userId],
  );

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category as Category,
    description: row.description,
    price: row.price,
    photo: row.photo,
  }));
}

/**
 * Check if a specific item is favourited by a user
 * @param -  db The SQLite database instance.
 * @param -  userId The ID of user
 * @param -  jewelleryId The ID of the item
 * @returns  returns true or false
 */
export async function isFavourite(
  db: SQLiteDatabase,
  userId: string,
  jewelleryId: number,
): Promise<boolean> {
  const row = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM favourites WHERE user_id = ? AND jewellery_id = ?",
    [userId, jewelleryId],
  );
  return (row?.count ?? 0) > 0;
}

// TTL = Time To Live (how long cached data remains valid before needing refresh)
// Exchange Rates update one per day, so 24 hours is a reasonable cache duration
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

/**
 * Retrieves cached exchange rates from  exchange_rate_cache table.
 * @param db - The SQLite database instance.
 * @returns Cached exchange rate data, or null if cache is missing or expired.
 */
export async function getCachedData(
  db: SQLiteDatabase,
): Promise<ExchangeRateData | null> {
  const rows = await db.getAllAsync<{
    to_currency: string;
    rate: number;
    cached_at: number;
  }>("SELECT * FROM exchange_rate_cache");

  if (rows.length === 0) return null;

  const age = Date.now() - rows[0].cached_at;
  if (age > CACHE_TTL_MS) return null;

  const result: ExchangeRateData = {
    base: "CAD",
    date: new Date().toISOString().split("T")[0],
    rates: { CNY: 0, USD: 0, EUR: 0, GBP: 0, AUD: 0, JPY: 0, KRW: 0 },
  };

  for (const row of rows) {
    if (row.to_currency in result.rates) {
      result.rates[row.to_currency as keyof typeof result.rates] = row.rate;
    }
  }
  return result;
}

/**
 * Save fresh exchange rates to the exchange_rate_cache table
 * @param db - The SQLite database instance.
 * @param data - The exchange rate data to cache.
 */
export async function cacheData(
  db: SQLiteDatabase,
  data: ExchangeRateData,
): Promise<void> {
  // INSERT OR REPLACE into cache table
  // Include all data fields + Date.now() as cached_at
  const now = Date.now();
  for (const [currency, rate] of Object.entries(data.rates)) {
    await db.runAsync(
      "INSERT OR REPLACE INTO exchange_rate_cache (from_currency, to_currency, rate, cached_at) VALUES (?, ?, ?, ?)",
      [data.base, currency, rate, now],
    );
  }
}

/**
 * Get preferred currency for a user, defaults to CAD
 * @param db - The SQLite database instance.
 * @param userId -  The ID of user
 * @returns
 */
export async function getPreferredCurrency(
  db: SQLiteDatabase,
  userId: string,
): Promise<string> {
  const row = await db.getFirstAsync<{ preferred_currency: string }>(
    "SELECT preferred_currency FROM user_preferences WHERE user_id = ?",
    [userId],
  );
  return row?.preferred_currency ?? "CAD";
}

/**
 * Save preferred currency for a user
 * @param db - The SQLite database instance.
 * @param userId -  The ID of user
 * @param currency -  The preferred currency code (e.g. 'CAD', 'CNY', 'USD').
 */
export async function setPreferredCurrency(
  db: SQLiteDatabase,
  userId: string,
  currency: string,
): Promise<void> {
  await db.runAsync(
    "INSERT OR REPLACE INTO user_preferences (user_id, preferred_currency) VALUES (?, ?)",
    [userId, currency],
  );
}
