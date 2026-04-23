import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { Stack } from "expo-router";
import { SQLiteProvider, useSQLiteContext } from "expo-sqlite";
import React from "react";
import { AuthProvider } from "../contexts/AuthContext";
import { initDb } from "../db/init";
import { ApiProvider } from "../state/apiContext";
import { JewelleryProvider } from "../state/JewelleryContext";
import { UserPreferenceProvider } from "../state/UserPreferenceContext";

function Container() {
  const db = useSQLiteContext();
  useDrizzleStudio(db);
  return (
    <AuthProvider>
      <JewelleryProvider>
        <ApiProvider>
          <UserPreferenceProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            </Stack>
          </UserPreferenceProvider>
        </ApiProvider>
      </JewelleryProvider>
    </AuthProvider>
  );
}
export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="yue.db" onInit={initDb}>
      <Container />
    </SQLiteProvider>
  );
}
