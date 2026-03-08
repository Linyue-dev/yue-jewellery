import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Create screen */}
      <Stack.Screen
        name="create"
        options={{
          presentation: "modal",
          title: "Add Item",
        }}
      />

      {/* Details screen */}
      <Stack.Screen
        name="[id]/index"
        options={{
          presentation: "modal",
          title: "Detail",
        }}
      />
      {/* Edit screen */}
      <Stack.Screen name="[id]/edit" options={{ title: "Edit" }} />
    </Stack>
  );
}
