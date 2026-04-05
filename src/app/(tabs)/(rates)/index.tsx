import { useRates } from "@/src/state/apiContext";
import { ActivityIndicator, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const { data, loading, error, refreshData } = useRates();

  if (loading) {
    return (
      <SafeAreaView>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView>
        <Text>⚠️ {error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <Text style={{ color: "black" }}>Current Exchange Rates (Base: CAD)</Text>
      <Text style={{ color: "black" }}>CNY: {data?.rates.CNY}</Text>
      <Text style={{ color: "black" }}>USD: {data?.rates.USD}</Text>
      <Text style={{ color: "black" }}>EUR: {data?.rates.EUR}</Text>
      <Text style={{ color: "black" }}>USD: {data?.rates.AUD}</Text>
      <Text style={{ color: "black" }}>EUR: {data?.rates.JPY}</Text>
    </SafeAreaView>
  );
}
