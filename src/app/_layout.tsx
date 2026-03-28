import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { Stack } from "expo-router";
import { SQLiteProvider, useSQLiteContext } from "expo-sqlite";
import React from "react";
import { JewelleryProvider } from "../context/JewelleryContext";
import { initDb } from "../db/init";

function Container() {
  const db = useSQLiteContext();
  useDrizzleStudio(db);
  return (
    <JewelleryProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </JewelleryProvider>
  );
}
export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="yue.db" onInit={initDb}>
      <Container />
    </SQLiteProvider>
  );
}
