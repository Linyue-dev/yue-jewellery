import { useAuth } from "@/src/contexts/AuthContext";
import { useRates } from "@/src/state/apiContext";
import { useJewellery } from "@/src/state/JewelleryContext";
import { useUserPreference } from "@/src/state/UserPreferenceContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ProductionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { items, deleteItem, addFavourite, removeFavourite, isFavourite } =
    useJewellery();
  const item = items.find((item) => item.id === Number(id));
  const { data } = useRates();
  const { preferredCurrency } = useUserPreference();
  const convertedPrice = data
    ? preferredCurrency === "CAD"
      ? item?.price.toFixed(2)
      : (
          item!.price * data.rates[preferredCurrency as keyof typeof data.rates]
        ).toFixed(2)
    : item?.price.toFixed(2);

  const { user, isAdmin } = useAuth();
  const [favourited, setFavourited] = useState(false);
  useEffect(() => {
    if (user && item) {
      isFavourite(user.id, item.id).then(setFavourited);
    }
  }, [user, item]);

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

  const handleToggleFavourite = async () => {
    if (!user) {
      router.push("/(auth)/login");
      return;
    }
    if (favourited) {
      await removeFavourite(user.id, Number(id));
    } else {
      await addFavourite(user.id, Number(id));
    }
    setFavourited(!favourited);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.container}>
        {/* Image + heart icon */}
        <View>
          <Image source={{ uri: item?.photo }} style={styles.image} />
          {!isAdmin && (
            <Ionicons
              name={favourited ? "heart" : "heart-outline"}
              size={28}
              color={favourited ? "red" : "white"}
              style={styles.heartIcon}
              onPress={handleToggleFavourite}
            />
          )}
        </View>
        {/* Product item info */}
        <View style={styles.info}>
          <Text style={styles.category}>{item?.category}</Text>
          <Text style={styles.title}>{item?.title}</Text>
          <Text style={styles.description}>{item?.description}</Text>

          {/* Price + currency converter */}
          <Text style={styles.price}>
            {convertedPrice} {preferredCurrency}
          </Text>
        </View>
        {isAdmin && (
          <View style={styles.actions}>
            <Ionicons
              name="pencil"
              size={24}
              color="#a67c28"
              onPress={handleUpdate}
            />
            <Ionicons
              name="trash"
              size={24}
              color="red"
              onPress={handleDelete}
            />
          </View>
        )}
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
});
