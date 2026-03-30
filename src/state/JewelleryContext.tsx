import { useSQLiteContext } from "expo-sqlite";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import jewelleryData from "../data/jewellery";
import * as Repository from "../db/repository";
import { JewelleryItem } from "../types/jewelleryItem";
import { initialState, jewelleryReducer } from "./reducer";
/**
 * Defines the shape of the Jewellery context.
 *
 * @property items - Array containing all jewellery items.
 * @property addItem - Function used to add a new jewellery item to the list.
 */
type JewelleryContextType = {
  items: JewelleryItem[];
  isLoading: boolean;
  error: string | null;
  addItem: (item: JewelleryItem) => void;
  updateItem: (updated: JewelleryItem) => void;
  deleteItem: (id: number) => void;
  toggleFavourite: (id: number) => void;
};

/**
 * React Context used to share jewellery data across components.
 *
 * The default value is `null` because the context should only be used
 * inside a `JewelleryProvider`.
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
  const [items, setItems] = useState(jewelleryData);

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
   * Toggle the favourite status of a jewellery item.
   *
   * @param id - The ID of the jewellery item to toggle.
   */
  const toggleFavourite = async (id: number) => {
    try {
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      const changes = { ...item, isFavourite: !item.isFavourite };
      await Repository.updateItem(db, id, changes);
      dispatch({ type: "updateSuccess", payload: changes });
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
        isLoading: state.isLoading,
        error: state.error,
        addItem,
        updateItem,
        deleteItem,
        toggleFavourite,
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
