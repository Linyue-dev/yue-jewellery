import { useUserPreference } from "@/src/state/UserPreferenceContext";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useAuth } from "../../contexts/AuthContext";

const CURRENCIES = ["CAD", "CNY", "USD", "EUR", "GBP", "JPY", "KRW"] as const;

export default function ProfileScreen() {
  const { isLoggedIn, user, signOut, isAdmin } = useAuth();
  const { preferredCurrency, setPreferredCurrency } = useUserPreference();

  // Show login/register options when user is not logged in
  if (!isLoggedIn) {
    return (
      <View>
        <Text>Welcome to Yue Jewellery</Text>
        <Pressable
          onPress={() => {
            router.push("/login");
          }}
          style={{
            padding: 16,
            marginTop: 20,
          }}
        >
          <Text>Login</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push("/(auth)/register")}
          style={{
            padding: 16,
            marginTop: 10,
          }}
        >
          <Text>Register</Text>
        </Pressable>
      </View>
    );
  }
  // Show profile content when user is logged in
  return (
    <View>
      <Text>Profile</Text>
      <Text>{user?.email}</Text>
      {!isAdmin && (
        <View>
          <Text>Preference Currency</Text>
          <View>
            {CURRENCIES.map((currency) => (
              <Pressable
                key={currency}
                onPress={() => setPreferredCurrency(currency)}
              >
                <Text>{currency}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
      <Pressable
        onPress={signOut}
        style={{
          padding: 16,
          marginTop: 10,
        }}
      >
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
}
