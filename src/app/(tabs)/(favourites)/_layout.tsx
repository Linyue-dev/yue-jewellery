import { Stack } from "expo-router";

export default function FavouritesLayout() {
  return (
    <Stack>
      {/* Index screen */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* Details screen */}
      <Stack.Screen name="[id]/index" options={{ title: "Detail" }} />
      {/* Edit screen */}
      <Stack.Screen name="[id]/edit" options={{ title: "Edit" }} />
    </Stack>
  );
}
