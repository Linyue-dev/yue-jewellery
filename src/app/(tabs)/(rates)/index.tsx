import { useRates } from "@/src/state/apiContext";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CURRENCY_LIST = [
  { flag: "🇺🇸", currencyCode: "USD" },
  { flag: "🇪🇺", currencyCode: "EUR" },
  { flag: "🇨🇳", currencyCode: "CNY" },
  { flag: "🇬🇧", currencyCode: "GBP" },
  { flag: "🇦🇺", currencyCode: "AUD" },
  { flag: "🇯🇵", currencyCode: "JPY" },
  { flag: "🇰🇷", currencyCode: "KRW" },
];
export default function App() {
  const { data, loading, error, refreshData } = useRates();

  if (loading) {
    return (
      <SafeAreaView style={styles.stataInfo}>
        <ActivityIndicator size="large" color="#C9A96E" />
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  if (error && !data) {
    return (
      <SafeAreaView style={styles.stataInfo}>
        <Text style={styles.errorText}>⚠️ {error}</Text>
        <Pressable style={styles.refreshButton} onPress={refreshData}>
          <Text style={styles.refreshText}>Try again</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
       {error && data && (
      <View style={styles.offlineBanner}>
        <Text style={styles.offlineText}>⚠️ {error}</Text>
      </View>
    )}
      <Text style={styles.header}>Current Exchange Rates (Base: CAD)</Text>
      {CURRENCY_LIST.map((item) => (
        <View style={styles.rateRow} key={item.currencyCode}>
          <View style={styles.currencyLeft}>
            <Text style={styles.flag}>{item.flag}</Text>
            <Text style={styles.currencyCode}>{item.currencyCode}</Text>
          </View>
          <Text style={styles.rate}>
            {data?.rates[item.currencyCode as keyof typeof data.rates]}
          </Text>
        </View>
      ))}

      <Text style={styles.lastUpdated}>Last updated: {data?.date}</Text>
      <Pressable style={styles.refreshButton} onPress={refreshData}>
        <Text style={styles.refreshText}>Refresh</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
    padding: 16,
  },
  header: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D2D2D",
    textAlign: "center",
    marginBottom: 24,
  },
  rateRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  currencyLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  flag: {
    fontSize: 28,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D2D2D",
  },
  rate: {
    fontSize: 16,
    fontWeight: "500",
    color: "#C9A96E",
  },
  lastUpdated: {
    textAlign: "center",
    color: "#999",
    fontSize: 13,
    marginTop: 8,
  },
  refreshButton: {
    backgroundColor: "#C9A96E",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginTop: 16,
  },
  refreshText: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },
  // Loading state
  stataInfo: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: "#C9A96E",
    fontSize: 14,
  },
  // Error state
  errorText: {
    color: "#E53935",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 12,
  },
  offlineBanner: {
  backgroundColor: "#FFF3CD",
  padding: 10,
  borderRadius: 8,
  marginBottom: 12,
  },
  offlineText: {
    color: "#856404",
    fontSize: 13,
    textAlign: "center",
  },
});
