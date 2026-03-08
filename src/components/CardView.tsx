import { FlatList, StyleSheet } from "react-native";

import { JewelleryItem } from "../types/jewelleryItem";
import ItemCard from "./ItemCard";

/**
 * Props for CardView component.
 */
interface CardViewProps {
  data: JewelleryItem[];
  onPress: (id: number) => void;
}

/**
 * CardView
 * Displays jewellery items in a card grid layout.
 */
export default function CardView(props: CardViewProps) {
  const { data, onPress } = props;

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <ItemCard item={item} onPress={() => onPress(item.id)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
  },
});
