import { useRates } from "@/src/state/apiContext";
import { useJewellery } from "@/src/state/JewelleryContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ProductionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { items, deleteItem, toggleFavourite } = useJewellery();
  const item = items.find((item) => item.id === Number(id));
  const { data } = useRates();
  const [showConverter, setShowConverter] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<
    "CNY" | "USD" | "EUR"
  >("CNY");
  const currencies = ["CNY", "USD", "EUR"] as const;
  const convertedPrice =
    showConverter && item && data
      ? (item.price * data.rates[selectedCurrency]).toFixed(2)
      : null;

  const handleUpdate = () => {
    router.push(`/(home)/${id}/edit`);
  };
  const handleDelete = () => {
    Alert.alert("Delete Item", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Confirm",
        onPress: () => {
          deleteItem(Number(id));
          router.back();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.container}>
        {/* Image + heart icon */}
        <View>
          <Image source={{ uri: item?.photo }} style={styles.image} />
          <Ionicons
            name={item?.isFavourite ? "heart" : "heart-outline"}
            size={28}
            color={item?.isFavourite ? "red" : "white"}
            style={styles.heartIcon}
            onPress={() => toggleFavourite(Number(id))}
          />
        </View>
        {/* Product item info */}
        <View style={styles.info}>
          <Text style={styles.category}>{item?.category}</Text>
          <Text style={styles.title}>{item?.title}</Text>
          <Text style={styles.description}>{item?.description}</Text>

          {/* Price + currency converter */}
          <Text style={styles.price}>${item?.price} CAD</Text>
          {/* click to convert */}
          <Pressable onPress={() => setShowConverter(!showConverter)}>
            <Text style={styles.convertToggle}>
              {showConverter ? "Hide converter ▲" : "Convert currency ▼"}
            </Text>
          </Pressable>
          {showConverter && convertedPrice && (
            <View style={styles.currencyRow}>
              <Text style={styles.converted}>
                ≈ {convertedPrice} {selectedCurrency}
              </Text>
              <View style={styles.convertedButton}>
                {currencies.map((currency) => (
                  <Pressable
                    key={currency}
                    onPress={() => setSelectedCurrency(currency)}
                    style={[
                      styles.currencyButton,
                      selectedCurrency === currency &&
                        styles.convertedButtonActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.convertedButtonText,
                        selectedCurrency === currency &&
                          styles.convertedButtonTextActive,
                      ]}
                    >
                      {currency}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}
        </View>
        <View style={styles.actions}>
          <Ionicons
            name="pencil"
            size={24}
            color="#a67c28"
            onPress={handleUpdate}
          />
          <Ionicons name="trash" size={24} color="red" onPress={handleDelete} />
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 400,
  },
  heartIcon: {
    position: "absolute",
    top: 12,
    right: 12,
  },
  info: {
    padding: 16,
  },
  category: {
    fontSize: 12,
    color: "#a67c28",
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#a67c28",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  converted: {
    fontSize: 16,
    color: "#888",
    marginTop: 4,
  },
  convertedText: {
    fontSize: 16,
    color: "#888",
  },
  convertedCurrency: {
    flexDirection: "row",
    gap: 6,
  },
  convertedButton: {
    flexDirection: "row",
    gap: 6,
  },
  convertedButtonActive: {
    backgroundColor: "#C9A96E",
  },
  convertedButtonText: {
    color: "#a67c28",
    fontSize: 12,
    fontWeight: "600",
  },
  convertedButtonTextActive: {
    color: "white",
  },
  convertToggle: {
    color: "#C9A96E",
    fontSize: 14,
    marginTop: 6,
  },
  currencyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  currencyButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "#f0e6d3",
  },
});
