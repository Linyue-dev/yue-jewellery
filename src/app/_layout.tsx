import { Stack } from "expo-router";
import { JewelleryProvider } from "../context/JewelleryContext";

export default function RootLayout() {
  return (
    <JewelleryProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </JewelleryProvider>
  );
}
