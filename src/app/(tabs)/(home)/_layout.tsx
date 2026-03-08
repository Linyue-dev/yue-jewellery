import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      {/* Index screen */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Create screen */}
      <Stack.Screen
        name="create"
        options={{
          presentation: "modal",
          title: "Add Item",
        }}
      />
      <Stack>
        {/* Details screen */}
        <Stack.Screen
          name="[id]/index"
          options={{
            title: "Detail",
          }}
        />
        {/* Edit screen */}
        <Stack.Screen name="[id]/edit" options={{ title: "Edit" }} />
      </Stack>
    </Stack>
  );
}
