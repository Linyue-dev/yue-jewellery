import { useUserPreference } from "@/src/state/UserPreferenceContext";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";

const CURRENCIES = ["CAD", "CNY", "USD", "EUR", "GBP", "JPY", "KRW"] as const;

export default function ProfileScreen() {
  const { isLoggedIn, user, signOut, isAdmin } = useAuth();
  const { preferredCurrency, setPreferredCurrency } = useUserPreference();

  // Show login/register options when user is not logged in
  if (!isLoggedIn) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Text style={styles.title}>Welcome to Yue Jewellery</Text>
          <Pressable
            onPress={() => {
              router.push("/login");
            }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Login</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/(auth)/register")}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Register</Text>
          </Pressable>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }
  // Show profile content when user is logged in
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.email}>{user?.email}</Text>
        {isAdmin && <Text style={styles.role}>Admin</Text>}
        {/* Currency picker - only for normal users */}
        {!isAdmin && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preference Currency</Text>
            <View style={styles.currencyRow}>
              {CURRENCIES.map((currency) => (
                <Pressable
                  key={currency}
                  onPress={() => setPreferredCurrency(currency)}
                  style={[
                    styles.currencyButton,
                    preferredCurrency === currency &&
                      styles.currencyButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.currencyButtonText,
                      preferredCurrency === currency &&
                        styles.currencyButtonTextActive,
                    ]}
                  >
                    {currency}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
        <Pressable onPress={signOut} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 8,
  },
  email: {
    fontSize: 14,
    color: "#888",
    marginBottom: 8,
  },
  role: {
    color: "#888",
    fontSize: 14,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 12,
  },
  currencyRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  currencyButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#f0e6d3",
  },

  currencyButtonActive: {
    backgroundColor: "#C9A96E",
  },

  currencyButtonText: {
    color: "#a67c28",
    fontSize: 14,
    fontWeight: "600",
  },
  currencyButtonTextActive: {
    color: "white",
  },
  button: {
    padding: 16,
    marginTop: 12,
    backgroundColor: "#C9A96E",
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  logoutButton: {
    padding: 16,
    marginTop: "auto",
    backgroundColor: "#f0e6d3",
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    color: "#a67c28",
    fontWeight: "600",
    fontSize: 16,
  },
});
