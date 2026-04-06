import { JewelleryContext } from "@/src/state/JewelleryContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";

export default function ProductionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { items, deleteItem, toggleFavourite } = useContext(JewelleryContext)!;
  const item = items.find((item) => item.id === Number(id));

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
        <Text style={styles.price}>${item?.price}</Text>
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
  info: { padding: 16 },
  category: { fontSize: 12, color: "#a67c28", marginBottom: 6 },
  title: { fontSize: 18, fontWeight: "700", color: "#2D2D2D", marginBottom: 8 },
  description: { fontSize: 14, color: "#666", marginBottom: 12 },
  price: { fontSize: 22, fontWeight: "700", color: "#a67c28" },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
});
