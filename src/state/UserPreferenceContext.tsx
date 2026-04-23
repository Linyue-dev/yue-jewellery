import { useSQLiteContext } from "expo-sqlite";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useAuth } from "../contexts/AuthContext";
import * as Repository from "../db/repository";

type UserPreferenceContextType = {
  preferredCurrency: string;
  setPreferredCurrency: (currency: string) => Promise<void>;
};

export const UserPreferenceContext =
  createContext<UserPreferenceContextType | null>(null);

/**
 * Provider component that supplies user preference state and actions
 * to all child components using the UserPreferenceContext.
 * @param children - React components that will have access to the context.
 */
export function UserPreferenceProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const { user } = useAuth();
  const [preferredCurrency, setPreferredCurrencyState] =
    useState<string>("CAD");

  // Load preference when user logs in
  useEffect(() => {
    if (!user) {
      setPreferredCurrencyState("CAD");
      return;
    }
    async function loadPreference() {
      const currency = await Repository.getPreferredCurrency(db, user!.id);
      setPreferredCurrencyState(currency);
    }
    loadPreference();
  }, [user]);

  /**
   * Save preferred currency for the current user.
   * @param currency - The preferred currency code (e.g. 'CAD', 'CNY', 'USD').
   */
  const setPreferredCurrency = async (currency: string) => {
    if (!user) return;
    await Repository.setPreferredCurrency(db, user.id, currency);
    setPreferredCurrencyState(currency);
  };

  return (
    <UserPreferenceContext.Provider
      value={{
        preferredCurrency,
        setPreferredCurrency,
      }}
    >
      {children}
    </UserPreferenceContext.Provider>
  );
}

// Custom hook
export function useUserPreference() {
  const context = useContext(UserPreferenceContext);
  if (!context)
    throw new Error(
      "useUserPreference must be used within UserPreferenceProvider",
    );
  return context;
}
