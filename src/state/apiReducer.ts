import { ExchangeRateData } from "../services/api";

// 1. Define action types (fetchStart, fetchSuccess, fetchError)
type ApiAction =
  | { type: "fetchStart" }
  | { type: "fetchSuccess"; payload: ExchangeRateData }
  | { type: "fetchError"; payload: string };

// 2. Define state shape (data, loading, error)
export interface ApiState {
  data: ExchangeRateData | null;
  loading: boolean;
  error: string | null;
}

export const initialApiState: ApiState = {
  data: null,
  loading: false,
  error: null,
};
// 3. Implement reducer
export function apiReducer(state: ApiState, action: ApiAction): ApiState {
  // switch (action.type)
  switch (action.type) {
    // fetchStart: set loading true, clear error
    case "fetchStart":
      return {
        ...state,
        loading: true,
        error: null,
      };

    // fetchSuccess: set data, loading false
    case "fetchSuccess":
      return {
        ...state,
        data: action.payload,
        loading: false,
        error: null,
      };

    // fetchError: set error, loading false
    case "fetchError":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
  }
}
