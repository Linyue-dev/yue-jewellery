import { JewelleryItem } from "../types/jewelleryItem";

// REDUCER: State management
export type JewelleryState = {
  items: JewelleryItem[];
  favourites: JewelleryItem[];
  isLoading: boolean;
  error: string | null;
};

// Initial state for the jewellery reducer
export const initialState: JewelleryState = {
  items: [],
  favourites: [],
  isLoading: false,
  error: null,
};

// Define JewelleryAction union type with: loadStart, loadSuccess, loadError,
// addSuccess (payload: Todo), toggleSuccess (id: number), removeSuccess (id: number)
export type JewelleryAction =
  | { type: "loadStart" }
  | { type: "loadSuccess"; payload: JewelleryItem[] }
  | { type: "loadError"; payload: string }
  | { type: "addSuccess"; payload: JewelleryItem }
  | { type: "updateSuccess"; payload: JewelleryItem }
  | { type: "removeSuccess"; payload: { id: number } }
  | { type: "loadFavouritesSuccess"; payload: JewelleryItem[] };

/**
 * Implement jewelleryReducer - handle all 6 action types with immutable updates
 * @param state
 * @param action
 * @returns
 */
export function jewelleryReducer(
  state: JewelleryState,
  action: JewelleryAction,
): JewelleryState {
  switch (action.type) {
    case "loadStart":
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case "loadSuccess":
      return {
        ...state,
        items: action.payload,
        isLoading: false,
        error: null,
      };

    case "loadError":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case "addSuccess":
      return {
        ...state,
        items: [action.payload, ...state.items],
      };

    case "updateSuccess":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      };

    case "removeSuccess":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };

    case "loadFavouritesSuccess":
      return { ...state, favourites: action.payload };

    default:
      return state;
  }
}
