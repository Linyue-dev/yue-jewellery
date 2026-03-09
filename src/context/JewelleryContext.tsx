import { createContext, ReactNode, useState } from "react";
import jewelleryData from "../data/jewellery";
import { JewelleryItem } from "../types/jewelleryItem";
/**
 * Defines the shape of the Jewellery context.
 *
 * @property items - Array containing all jewellery items.
 * @property addItem - Function used to add a new jewellery item to the list.
 */
type JewelleryContextType = {
  items: JewelleryItem[];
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
  /**
   * Adds a new jewellery item to the existing list.
   *
   * @param item - The jewellery item to add.
   */
  const addItem = (item: JewelleryItem) => {
    setItems((prev) => [...prev, item]);
  };

  /**
   * Update an existing jewellery item.
   * @param updated - edit jewellery itmes.
   */
  const updateItem = (updated: JewelleryItem) => {
    setItems((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
  };
  /**
   * Delete a jewellery item by its ID.
   *
   * @param id - The ID of the jewellery item to delete.
   */
  const deleteItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };
  /**
   * Toggle the favourite status of a jewellery item.
   *
   * @param id - The ID of the jewellery item to toggle.
   */
  const toggleFavourite = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavourite: !item.isFavourite } : item,
      ),
    );
  };

  /**
   * Provides the jewellery state and actions to child components.
   */
  return (
    <JewelleryContext.Provider
      value={{ items, addItem, updateItem, deleteItem, toggleFavourite }}
    >
      {children}
    </JewelleryContext.Provider>
  );
}
