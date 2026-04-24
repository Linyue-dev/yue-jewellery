import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useUserPreference } from "../state/UserPreferenceContext";
import { useRates } from "../state/apiContext";
import { JewelleryItem } from "../types/jewelleryItem";

/**
 * Props for ItemList component.
 */
interface ItemListProp {
  item: JewelleryItem;
  onPress: () => void;
}
/**
 * Displays a jewellery item list.
 */
export default function ItemList(props: ItemListProp) {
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
      <View style={styles.list}>
        <Image source={{ uri: item.photo }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>
            {convertedPrice} {preferredCurrency}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 10,
    marginVertical: 6,
    marginHorizontal: 12,
    alignItems: "center",
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "black",
  },
  price: {
    fontSize: 12,
    fontWeight: "500",
    color: "orange",
    marginTop: 5,
  },
});
