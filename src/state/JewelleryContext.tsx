import { useSQLiteContext } from "expo-sqlite";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
} from "react";
import * as Repository from "../db/repository";
import { JewelleryItem } from "../types/jewelleryItem";
import { initialState, jewelleryReducer } from "./reducer";
/**
 * Defines the shape of the Jewellery context.
 * Provides jewellery items state and CRUD operations to child components.
 */
type JewelleryContextType = {
  items: JewelleryItem[];
  favourites: JewelleryItem[];
  isLoading: boolean;
  error: string | null;
  addItem: (item: Omit<JewelleryItem, "id">) => Promise<void>;
  updateItem: (updated: JewelleryItem) => Promise<void>;
  deleteItem: (id: number) => Promise<void>;
  addFavourite: (userId: string, jewelleryId: number) => Promise<void>;
  removeFavourite: (userId: string, jewelleryId: number) => Promise<void>;
  isFavourite: (userId: string, jewelleryId: number) => Promise<boolean>;
  loadFavourites: (userId: string) => Promise<void>;
};

/**
 * React Context used to share jewellery data across components.
 */
export const JewelleryContext = createContext<JewelleryContextType | null>(
  null,
);

/**
 * Provider component that supplies jewellery state and actions
 * to all child components using the `JewelleryContext`.
 *
 * @param children - React components that will have access to the context.
 */
export function JewelleryProvider({ children }: { children: ReactNode }) {
  /**
   * State that stores the list of jewellery items.
   * Initialized with `jewelleryData`.
   */

  const db = useSQLiteContext();
  const [state, dispatch] = useReducer(jewelleryReducer, initialState);

  // Initial loading
  useEffect(() => {
    async function loadItems() {
      dispatch({ type: "loadStart" });
      try {
        const items = await Repository.getAllItems(db);
        dispatch({ type: "loadSuccess", payload: items });
      } catch (err) {
        if (!Repository.isClosedResourceSqliteError(err)) {
          dispatch({ type: "loadError", payload: "Failed to load items" });
        }
      }
    }
    loadItems();
  }, []);

  /**
   * Adds a new jewellery item to the existing list.
   *
   * @param item - The jewellery item to add.
   */
  const addItem = async (item: Omit<JewelleryItem, "id">) => {
    try {
      const id = await Repository.insertItem(db, item);
      dispatch({ type: "addSuccess", payload: { ...item, id } });
    } catch (err) {
      if (!Repository.isClosedResourceSqliteError(err)) {
        console.error("DB Error:", err);
      }
    }
  };

  /**
   * Update an existing jewellery item.
   * @param updated - edit jewellery itmes.
   */
  const updateItem = async (changes: JewelleryItem) => {
    try {
      await Repository.updateItem(db, changes.id, changes);
      dispatch({ type: "updateSuccess", payload: changes });
    } catch (err) {
      if (!Repository.isClosedResourceSqliteError(err)) {
        console.error("DB Error:", err);
      }
    }
  };
  /**
   * Delete a jewellery item by its ID.
   *
   * @param id - The ID of the jewellery item to delete.
   */
  const deleteItem = async (id: number) => {
    try {
      await Repository.deleteItem(db, id);
      dispatch({ type: "removeSuccess", payload: { id } });
    } catch (err) {
      if (!Repository.isClosedResourceSqliteError(err)) {
        console.error("DB Error:", err);
      }
    }
  };

  /**
   * Adds a jewellery item to the user's favourites.
   * @param userId - The Supabase user ID.
   * @param jewelleryId - The ID of the jewellery item to add.
   */
  const addFavourite = async (userId: string, jewelleryId: number) => {
    try {
      await Repository.addFavourite(db, userId, jewelleryId);
      // reload favourites
      const updated = await Repository.getFavourites(db, userId);
      dispatch({ type: "loadFavouritesSuccess", payload: updated });
    } catch (err) {
      if (!Repository.isClosedResourceSqliteError(err)) {
        console.error("DB Error:", err);
      }
    }
  };

  /**
   * Removes a jewellery item from the user's favourites.
   * @param userId - The Supabase user ID.
   * @param jewelleryId - The ID of the jewellery item to remove.
   */
  const removeFavourite = async (userId: string, jewelleryId: number) => {
    try {
      await Repository.removeFavourite(db, userId, jewelleryId);
      const updated = await Repository.getFavourites(db, userId);
      dispatch({ type: "loadFavouritesSuccess", payload: updated });
    } catch (err) {
      if (!Repository.isClosedResourceSqliteError(err)) {
        console.error("DB Error:", err);
      }
    }
  };

  /**
   * Checks if a specific jewellery item is in the user's favourites.
   * @param userId - The Supabase user ID.
   * @param jewelleryId - The ID of the jewellery item to check.
   * @returns True if the item is favourited, false otherwise.
   */
  const isFavourite = async (
    userId: string,
    jewelleryId: number,
  ): Promise<boolean> => {
    return await Repository.isFavourite(db, userId, jewelleryId);
  };

  /**
   * Loads all favourite items for a specific user from the database.
   * Should be called when the user logs in or navigates to the Favourites tab.
   * @param userId - The Supabase user ID.
   */
  const loadFavourites = async (userId: string) => {
    try {
      const items = await Repository.getFavourites(db, userId);
      dispatch({ type: "loadFavouritesSuccess", payload: items });
    } catch (err) {
      if (!Repository.isClosedResourceSqliteError(err)) {
        console.error("DB Error:", err);
      }
    }
  };

  /**
   * Provides the jewellery state and actions to child components.
   */
  return (
    <JewelleryContext.Provider
      value={{
        items: state.items,
        favourites: state.favourites,
        isLoading: state.isLoading,
        error: state.error,
        addItem,
        updateItem,
        deleteItem,
        addFavourite,
        removeFavourite,
        isFavourite,
        loadFavourites,
      }}
    >
      {children}
    </JewelleryContext.Provider>
  );
}
// Custom hook
export function useJewellery() {
  const context = useContext(JewelleryContext);
  if (!context)
    throw new Error("useJewellery must be used within JewelleryProvider");
  return context;
}
