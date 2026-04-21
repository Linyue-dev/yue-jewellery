import { useAuth } from "@/src/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  const { isLoggedIn, isAdmin } = useAuth();
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {/* Public tab - always visible */}
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* Public tab - always visible */}
      <Tabs.Screen
        name="(rates)"
        options={{
          title: "Rates",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="swap-horizontal-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Protected tabs - only visible when logged in */}
      <Tabs.Protected guard={isLoggedIn && !isAdmin}>
        <Tabs.Screen
          name="(favourites)"
          options={{
            title: "Favourites",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="heart" size={size} color={color} />
            ),
          }}
        />
      </Tabs.Protected>

      {/* Public tab - content depend on isLogedIn, login shows profile, unlogin shows login page */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
