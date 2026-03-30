import { SQLiteDatabase } from "expo-sqlite";
import { JewelleryItem } from "../types/jewelleryItem";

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
  return await db.getAllAsync("SELECT * FROM jewellery_items");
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
    "INSERT INTO jewellery_items (title, category, description, price, photo, is_favourite, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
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
    "UPDATE jewellery_items SET title=?, category=?, description=?, price=?, photo=?, is_favourite=? WHERE id=?",
    [
      changes.title,
      changes.category,
      changes.description,
      changes.price,
      changes.photo,
      changes.isFavourite ? 1 : 0,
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
 * Toggles or sets the favourite status of a jewellery item.
 *
 * @param db - The SQLite database instance.
 * @param id - The ID of the item.
 * @param value - The new favourite status (true = favourite, false = not favourite).
 * @returns A promise that resolves when the update is complete.
 */
export async function toggleFavourite(
  db: SQLiteDatabase,
  id: number,
  value: boolean,
): Promise<void> {
  await db.runAsync("UPDATE jewellery_items SET is_favourite=? WHERE id=?", [
    value ? 1 : 0,
    id,
  ]);
}
