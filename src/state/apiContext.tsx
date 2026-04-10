import NetInfo from '@react-native-community/netinfo';
import { useSQLiteContext } from "expo-sqlite";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
} from "react";
import * as Repository from "../db/repository";
import { ExchangeRateData, fetchExchangeRates } from "../services/api";
import { apiReducer, initialApiState } from "./apiReducer";
/**
 * Defines the shape of the API context.
 * Provides exchange rate data and refresh functionality to child components.
 */
type ApiContextType = {
  data: ExchangeRateData | null;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
};

/**
 * React Context used to share exchange rate data across components.
 * Default value is null — must be used inside ApiProvider.
 */
export const ApiContext = createContext<ApiContextType | null>(null);

/**
 * Provider component that supplies exchange rate state and actions
 * to all child components using the ApiContext.
 * @param children - React components that will have access to the context.
 */
export function ApiProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [state, dispatch] = useReducer(apiReducer, initialApiState);

  useEffect(() => {
    refreshData();
  }, []);

  /**
   * Checks SQLite cache first, fetches from API if cache is missing or expired.
   * Dispatches fetchStart, fetchSuccess, or fetchError actions accordingly.
   */
  async function refreshData() {
    // Dispatch fetchStart action
    dispatch({ type: "fetchStart" });
    try {
      // 1. Check cache first: getCachedData(db, key)
      const cachedData = await Repository.getCachedData(db);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Demo delay

      // Check internet status 
      const netState = await NetInfo.fetch();
      const isOffline = !netState.isConnected;
      
      // 2. If cache hit, dispatch fetchSuccess with cached data, return
      if (cachedData) {
        dispatch({ type: "fetchSuccess", payload: cachedData });
        console.log("✓ Cache hit! Using cached rates.");
          if (isOffline) {
          dispatch({ type: "fetchError", payload: "Offline - showing cached data" });
          console.log("⚠️ Offline - using cached data");
        }
        return;
      }
      // 3. Cache miss/expired: call API fetch function
      const freshData = await fetchExchangeRates();
      console.log("✗ Cache miss. Fetching from API...");

      // 4. Save fresh data to cache: cacheData(db, fresh)
      await Repository.cacheData(db, freshData);

      // 5. Dispatch fetchSuccess with fresh data
      dispatch({ type: "fetchSuccess", payload: freshData });
    } catch (e) {
      console.log('fetch error:', e);
      const message = e instanceof Error ? e.message : "Failed to fetch rates";
      dispatch({ type: "fetchError", payload: message });
    }
  }

  return (
    <ApiContext.Provider
      value={{
        data: state.data,
        loading: state.loading,
        error: state.error,
        refreshData,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
}

// 6. Custom hook
/**
 * Custom hook to access exchange rate context.
 * @returns ApiContextType with data, loading, error, and refreshData.
 */
export function useRates() {
  const context = useContext(ApiContext);
  if (!context) throw new Error("useRates must be used within ApiProvider");
  return context;
}
