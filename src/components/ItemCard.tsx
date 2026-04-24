import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useRates } from "../state/apiContext";
import { useUserPreference } from "../state/UserPreferenceContext";
import { JewelleryItem } from "../types/jewelleryItem";

/**
 * Props for ItemCard component.
 */
interface ItemCardProps {
  item: JewelleryItem;
  onPress: () => void;
}

/**
 * Displays a jewellery item card.
 */
export default function ItemCard(props: ItemCardProps) {
  const item = props.item;
  const { preferredCurrency } = useUserPreference();
  const { data } = useRates();
  const convertedPrice =
    data && preferredCurrency !== "CAD"
      ? (
          item.price * data.rates[preferredCurrency as keyof typeof data.rates]
        ).toFixed(2)
      : item.price.toFixed(2);
  return (
    <Pressable onPress={props.onPress} style={{ flex: 1 }}>
      <View style={styles.card}>
        <Image source={{ uri: item.photo }} style={styles.image} />
        <View style={styles.info}>
          <View style={styles.categoryItem}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>
          <Text style={styles.price}>
            {convertedPrice} {preferredCurrency}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    margin: 6,
    flex: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 140,
    resizeMode: "cover",
  },
  info: {
    padding: 10,
  },
  categoryItem: {
    backgroundColor: "#f0e6d3",
    alignSelf: "flex-start",
    borderRadius: 10,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 11,
    color: "orange",
    fontWeight: "500",
    padding: 2,
  },
  title: {
    fontSize: 12,
    fontWeight: "500",
    color: "black",
    marginBottom: 4,
  },
  description: {
    fontSize: 10,
    color: "gray",
    marginBottom: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
    color: "orange",
  },
});
