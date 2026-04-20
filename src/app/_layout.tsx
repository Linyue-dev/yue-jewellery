import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { Stack } from "expo-router";
import { SQLiteProvider, useSQLiteContext } from "expo-sqlite";
import React from "react";
import { AuthProvider } from "../contexts/AuthContext";
import { initDb } from "../db/init";
import { JewelleryProvider } from "../state/JewelleryContext";
import { ApiProvider } from "../state/apiContext";

function Container() {
  const db = useSQLiteContext();
  useDrizzleStudio(db);
  return (
    <AuthProvider>
      <JewelleryProvider>
        <ApiProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          </Stack>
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
